package com.uade.tpo.demo.controllers.reservation;

import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.RequestParam;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;



@RestController
@RequestMapping("/reservations")
public class ReservationController {


    @GetMapping  //Ver mis reservas
    public String getMyReservation(@RequestParam String param) {
        return new String();
    }
    
    @GetMapping("/{id}") //Ver detalle de una reserva
    public String getReservationById(@PathVariable String param) {
        return new String();
    }
    
    @PostMapping //Crear una reserva
    public String createReservation(@RequestBody String entity) {
        //TODO: process POST request
        
        return entity;
    }
    
    @PostMapping("/{id}/pay")
    public String payReservation(@RequestBody String entity) {
        //TODO: process POST request
        
        return entity;
    }
    
}
