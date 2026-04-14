package com.uade.tpo.demo.controllers.config;

import org.springframework.context.annotation.Bean;
import org.springframework.context.annotation.Configuration;
import org.springframework.security.authentication.AuthenticationProvider;
import org.springframework.security.config.annotation.method.configuration.EnableMethodSecurity;
import org.springframework.security.config.annotation.web.builders.HttpSecurity;
import org.springframework.security.config.annotation.web.configuration.EnableWebSecurity;
import org.springframework.security.config.http.SessionCreationPolicy;
import org.springframework.security.web.SecurityFilterChain;
import org.springframework.security.web.authentication.UsernamePasswordAuthenticationFilter;
import lombok.RequiredArgsConstructor;

@Configuration
@EnableWebSecurity
@RequiredArgsConstructor
@EnableMethodSecurity
public class SecurityConfig {

    private final JwtAuthenticationFilter jwtAuthFilter;
    private final AuthenticationProvider authenticationProvider;

    @Bean
    public SecurityFilterChain securityFilterChain(HttpSecurity http) throws Exception {

        http
            .csrf(csrf -> csrf.disable())
            .sessionManagement(session ->
                session.sessionCreationPolicy(SessionCreationPolicy.STATELESS)
            )
            .authenticationProvider(authenticationProvider)
            .addFilterBefore(jwtAuthFilter, UsernamePasswordAuthenticationFilter.class)

            .authorizeHttpRequests(auth -> auth

                //end points publicos
                .requestMatchers("/api/v1/auth/**").permitAll()
                .requestMatchers("/error/**").permitAll()

                // user loggeado puede acceder a su perfil y actualizarlo
                .requestMatchers("/users/user/obtener", "/users/user/actualizar")
                    .authenticated()

                // vendedores y admin pueden acceder a la lista de vendedores y a los perfiles de los vendedores
                .requestMatchers("/users/sellers/**")
                    .hasAnyRole("SELLER", "ADMIN")

                // admin puede acceder a los perfiles de cualquier usuario
                .requestMatchers("/users/admin/**")
                    .hasRole("ADMIN")

                .requestMatchers("/cart/**").authenticated()
           
                // cualquier otra request
                .anyRequest().authenticated()

                );

        return http.build();
    }
}