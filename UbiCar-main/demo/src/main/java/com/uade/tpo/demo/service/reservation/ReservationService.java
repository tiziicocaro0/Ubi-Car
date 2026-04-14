package com.uade.tpo.demo.service.reservation;

import java.util.List;

import com.uade.tpo.demo.entity.Reservation;
import com.uade.tpo.demo.entity.ReservationStatus;

public interface ReservationService {
    Reservation createReservation(Reservation reservation);
    List<Reservation> getReservationsByUser(Long userId);
    List<Reservation> getReservationsByProduct(Long productId);
    Reservation updateReservationStatus(Long reservationId, ReservationStatus status);
    void cancelReservation(Long reservationId);
    Reservation getReservationById(Long reservationId);
}
