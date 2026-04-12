package com.uade.tpo.demo.service.cart;

import java.util.Optional;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.security.core.context.SecurityContextHolder;
import org.springframework.stereotype.Service;

import com.uade.tpo.demo.controllers.cart.CartItemRequest;
import com.uade.tpo.demo.entity.Cart;
import com.uade.tpo.demo.entity.CartItem;
import com.uade.tpo.demo.entity.Product;
import com.uade.tpo.demo.entity.User;
import com.uade.tpo.demo.repository.CartItemRepository;
import com.uade.tpo.demo.repository.CartRepository;
import com.uade.tpo.demo.repository.ProductRepository;
import com.uade.tpo.demo.repository.UserRepository;
import org.springframework.security.core.Authentication;



@Service
public class CartServiceImpl implements CartService {

    @Autowired
    private CartRepository cartRepository;

    @Autowired
    private CartItemRepository cartItemRepository;

    @Autowired
    private ProductRepository productRepository;

    @Autowired
    private UserRepository userRepository;

    // obtener usuario logueado
    private User getUserFromToken() {
        Authentication auth = SecurityContextHolder.getContext().getAuthentication();
        String email = auth.getName();

        return userRepository.findByEmail(email)
                .orElseThrow(() -> new RuntimeException("Usuario no encontrado"));
    }

    // obtener carrito actual
    @Override
    public Cart getCart() {
        User user = getUserFromToken();

        return cartRepository.findByUserId(user.getId())
                .orElseThrow(() -> new RuntimeException("Carrito no encontrado"));
    }

    // agregar producto al carrito
    @Override
    public Cart addProduct(CartItemRequest request) {

        User user = getUserFromToken();

        Cart cart = cartRepository.findByUserId(user.getId())
                .orElseThrow(() -> new RuntimeException("Carrito no encontrado"));

        Product product = productRepository.findById(request.getProductId())
                .orElseThrow(() -> new RuntimeException("Producto no encontrado"));



        // buscar si ya existe
        Optional<CartItem> existingItem = cart.getItems().stream()
                .filter(item -> item.getProduct().getId().equals(request.getProductId()) && item.getDate().equals(request.getDate()))
                .findFirst();

        // validar si el producto se agrego a carrito y si coincide con la fecha --> si pasa eso no se puede agregar al carrito
        // falta validacion de disponibilidad de fechas con la clase de fechas bloqueadas

        // existe mismo producto con misma fecha, actualizar fecha
        if (existingItem.isPresent()) {
            throw new RuntimeException("Producto ya esta agregado"); 
        
            
        // existe producto pero con fecha diferente, agregar nuevo item
        } else {
            // nuevo item
            CartItem item = new CartItem();
            item.setCart(cart);
            item.setProduct(product);
            item.setDate(request.getDate());

            cart.getItems().add(item);
        }

        return cartRepository.save(cart);
    }

    // modificar cantidad de un producto en el carrito
    @Override
    public Cart modifyCart(CartItemRequest request) {

        User user = getUserFromToken();

        Cart cart = cartRepository.findByUserId(user.getId())
                .orElseThrow(() -> new RuntimeException("Carrito no encontrado"));

        for (CartItem item : cart.getItems()) {
            if (item.getProduct().getId().equals(request.getProductId())) {
                item.setDate(request.getDate());
                return cartRepository.save(cart);
                
            }
        }

        throw new RuntimeException("Producto no encontrado en el carrito");
    }

    // confirmar compra y vaciar carrito
    @Override
    public Cart confirmCart() {

        User user = getUserFromToken();

        Cart cart = cartRepository.findByUserId(user.getId())
                .orElseThrow(() -> new RuntimeException("Carrito no encontrado"));

        cart.getItems().clear();
        return cartRepository.save(cart);

    }
}