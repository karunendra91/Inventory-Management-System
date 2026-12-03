package com.inventory;

import org.springframework.boot.SpringApplication;
import org.springframework.boot.autoconfigure.SpringBootApplication;
import org.springframework.context.ConfigurableApplicationContext;
import org.springframework.core.env.ConfigurableEnvironment;

import com.jspider.student_crud_operation.StudentCrudOperationBootApplication;

@SpringBootApplication
public class InventoryManagementSystemApplication {

	public static void main(String[] args) {
		   ConfigurableApplicationContext applicationContext =
				   SpringApplication.run(InventoryManagementSystemApplication.class, args);

     
              ConfigurableEnvironment environment =
                applicationContext.getEnvironment();

        String port = environment.getProperty("server.port");

        String appName =
                environment.getProperty("spring.application.name");

        System.out.println("-----------------------------------");
        System.out.println("My application is running!");
        System.out.println("My application port = " + port);
        System.out.println("My application name = " + appName);
        System.out.println("-----------------------------------");
    }
	}

