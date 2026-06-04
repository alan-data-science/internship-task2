package com.example.task.controller;

import com.example.task.model.Subscriber;
import com.example.task.repository.SubscriberRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/subscribers")
@CrossOrigin
public class SubscriberController {

    @Autowired
    private SubscriberRepository repo;

    @GetMapping
    public List<Subscriber> getAll() {
        return repo.findAll();
    }

    @DeleteMapping("/{id}")
    public void delete(@PathVariable Long id) {
        repo.deleteById(id);
    }
}