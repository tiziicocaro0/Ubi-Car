package com.uade.tpo.demo.controllers.user;

import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RequestParam;
import org.springframework.web.bind.annotation.PutMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.PathVariable;



@RestController
@RequestMapping("users")
public class UserController {

    //Mi perfil

    @GetMapping("/me") //Obtener datos del usuario logueado
    public String getMyProfile(@RequestParam String param) {
        return new String();
    }
    
    @PutMapping("/me") //Actualizar datos del usuario logueado
    public String updateProfile(@PathVariable String id, @RequestBody String entity) {
        //TODO: process PUT request
        
        return entity;
    }


    //Vendedores

    @GetMapping("/vendors") //Obtener todos los vendedores
    public String getVendors(@RequestParam String param) {
        return new String();
    }

    @GetMapping("/vendors/{id}") //Obtener datos de un vendedor por id
    public String getVendor(@PathVariable String id) {
        return new String();
    }

    //Administradores

    @GetMapping //Obtener todos los usuarios
    public String getUsers(@RequestParam String param) {
        return new String();
    }
    
    @GetMapping("/{id}") //Obtener datos de un usuario por id
    public String getUser(@PathVariable String id) {
        return new String();
    }
    
    
    @PutMapping("/{id}/role") //Actualizar rol de un usuario por id
    public String updateRole(@PathVariable String id, @RequestBody String entity) {
        //TODO: process PUT request
        
        return entity;
    }

}
