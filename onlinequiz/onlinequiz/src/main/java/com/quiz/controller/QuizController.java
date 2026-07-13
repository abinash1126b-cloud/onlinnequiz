package com.quiz.controller;

import java.util.List;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RestController;

import com.quiz.model.Question;
import com.quiz.repository.QuestionRepository;

@RestController
public class QuizController {

    @Autowired
    private QuestionRepository repository;

    @GetMapping("/questions")
    public List<Question> getQuestions() {
        return repository.findAll();
    }
}