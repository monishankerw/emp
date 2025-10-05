package com.emp.service;

import com.emp.dto.EmpDto;

public class EmpService {
    public static void main(String[] args) {
        // Create a new employee DTO
        EmpDto empDto = new EmpDto();
        System.out.println("Initial Employee details: " + empDto);
        saveEmp(empDto);
        System.out.println("\nEmployee details after save:");
        System.out.println("ID: " + empDto.getId());
        System.out.println("Name: " + empDto.getName());
        System.out.println("Email: " + empDto.getEmail());
        System.out.println("Address: " + empDto.getAddress());
    }

    public static void saveEmp(EmpDto empDto) {
        empDto.setId(1);
        empDto.setName("Monishanker");
        empDto.setEmail("monishanker@gmail.com");
        empDto.setAddress("Hyderabad");
        // In a real application, this would save to a database
        System.out.println("Employee saved successfully: " + empDto);
    }
}
