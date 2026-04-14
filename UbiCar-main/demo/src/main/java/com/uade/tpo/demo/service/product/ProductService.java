package com.uade.tpo.demo.service.product;


import java.time.LocalDate;
import java.util.List;
import java.util.Optional;

import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PatchMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.PutMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestParam;

import com.uade.tpo.demo.entity.Product;

public interface ProductService {

 //   
    public List<Product> getAvailableProducts(LocalDate date);
    
    public List<Product> getActiveProducts();
    
//
    public Optional<Product> getProductById( Long id);
    
//
    public Product createProduct( Product product);


    public String updateProduct( String id,  String entity);

    public String updateProductState( String id,  String entity);
    
}