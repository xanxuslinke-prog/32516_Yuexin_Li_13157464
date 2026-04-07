package com.example.expensetracker.controller;

import com.example.expensetracker.entity.Expense;
import com.example.expensetracker.repository.ExpenseRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.math.BigDecimal;
import java.time.format.DateTimeFormatter;
import java.util.HashMap;
import java.util.LinkedHashMap;
import java.util.List;
import java.util.Map;
import java.util.stream.Collectors;

@RestController
@RequestMapping("/api/expenses")
public class ExpenseController {

    @Autowired
    private ExpenseRepository expenseRepository;

    // 1. Create - Add a new expense
    @PostMapping
    public Expense createExpense(@RequestBody Expense expense) {
        return expenseRepository.save(expense);
    }

    // 2. Read - Get all expenses
    @GetMapping
    public List<Expense> getAllExpenses() {
        return expenseRepository.findAll();
    }

    // 3. Read - Get expenses by category
    @GetMapping("/category/{category}")
    public List<Expense> getExpensesByCategory(@PathVariable String category) {
        return expenseRepository.findByCategory(category);
    }

    // 4. Update - Modify an expense
    @PutMapping("/{id}")
    public ResponseEntity<Expense> updateExpense(@PathVariable Long id, @RequestBody Expense expenseDetails) {
        return expenseRepository.findById(id)
                .map(expense -> {
                    expense.setTitle(expenseDetails.getTitle());
                    expense.setCategory(expenseDetails.getCategory());
                    expense.setAmount(expenseDetails.getAmount());
                    expense.setDate(expenseDetails.getDate());
                    expense.setDescription(expenseDetails.getDescription());
                    Expense updated = expenseRepository.save(expense);
                    return ResponseEntity.ok(updated);
                }).orElse(ResponseEntity.notFound().build());
    }

    // 5. Delete - Remove an expense
    @DeleteMapping("/{id}")
    public ResponseEntity<Object> deleteExpense(@PathVariable Long id) {
        return expenseRepository.findById(id)
                .map(expense -> {
                    expenseRepository.delete(expense);
                    return ResponseEntity.noContent().build();
                }).orElse(ResponseEntity.notFound().build());
    }

    // =====================================================
    // Additional Feature 1: Summary by category
    // =====================================================
    @GetMapping("/summary/category")
    public ResponseEntity<Map<String, Object>> getSummaryByCategory() {
        List<Expense> expenses = expenseRepository.findAll();

        Map<String, BigDecimal> summary = expenses.stream()
                .collect(Collectors.groupingBy(
                        Expense::getCategory,
                        Collectors.mapping(Expense::getAmount, Collectors.reducing(BigDecimal.ZERO, BigDecimal::add))
                ));

        BigDecimal total = summary.values().stream().reduce(BigDecimal.ZERO, BigDecimal::add);

        Map<String, Object> response = new HashMap<>();
        response.put("summary", summary);
        response.put("total", total);

        return ResponseEntity.ok(response);
    }

    // =====================================================
    // Additional Feature 2: Monthly trend
    // =====================================================
    @GetMapping("/trend/monthly")
    public ResponseEntity<Map<String, BigDecimal>> getMonthlyTrend() {
        List<Expense> expenses = expenseRepository.findAll();

        Map<String, BigDecimal> trend = expenses.stream()
                .collect(Collectors.groupingBy(
                        expense -> expense.getDate().format(DateTimeFormatter.ofPattern("yyyy-MM")),
                        Collectors.mapping(Expense::getAmount, Collectors.reducing(BigDecimal.ZERO, BigDecimal::add))
                ));

        return ResponseEntity.ok(trend.entrySet().stream()
                .sorted(Map.Entry.comparingByKey())
                .collect(Collectors.toMap(
                        Map.Entry::getKey,
                        Map.Entry::getValue,
                        (e1, e2) -> e1,
                        LinkedHashMap::new
                )));
    }
}
