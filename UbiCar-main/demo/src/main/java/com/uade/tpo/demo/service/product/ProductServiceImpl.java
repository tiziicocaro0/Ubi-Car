package com.uade.tpo.demo.service.product;

import java.time.LocalDate;
import java.util.List;
import java.util.Optional;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import com.uade.tpo.demo.entity.Product;
import com.uade.tpo.demo.repository.ProductRepository;

@Service
public class ProductServiceImpl implements ProductService {

    @Autowired
    private ProductRepository productRepository;

  
    public List<Product> getAvailableProducts(LocalDate date) {
        return productRepository.findAvailableProducts(date); 
    }


    public List<Product> getActiveProducts() {
        return productRepository.findByActiveTrue();
    }

   
    public Optional<Product> getProductById(Long id) {
        return productRepository.findById(id);
    }


    public Product createProduct(Product product) {
        return productRepository.save(product);
    }


    public String updateProduct(String id, String entity) {
        return entity;
    }


    public String updateProductState(String id, String entity) {
        return entity;
    }
}