package com.quiz.repository;

import org.springframework.data.mongodb.repository.MongoRepository;
import com.quiz.model.Question;

public interface QuestionRepository extends MongoRepository<Question, String> {

}