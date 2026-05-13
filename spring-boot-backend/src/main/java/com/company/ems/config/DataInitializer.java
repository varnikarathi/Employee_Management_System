package com.company.ems.config;

import com.company.ems.entity.Employee;
import com.company.ems.entity.EmployeeStatus;
import com.company.ems.repository.EmployeeRepository;
import lombok.RequiredArgsConstructor;
import lombok.extern.slf4j.Slf4j;
import org.springframework.boot.CommandLineRunner;
import org.springframework.stereotype.Component;

import java.math.BigDecimal;
import java.time.LocalDate;
import java.util.Arrays;
import java.util.List;
import java.util.Random;

@Component
@RequiredArgsConstructor
@Slf4j
public class DataInitializer implements CommandLineRunner {

    private final EmployeeRepository employeeRepository;

    private static final List<String> FIRST_NAMES = Arrays.asList(
            "James", "Mary", "John", "Patricia", "Robert", "Jennifer", "Michael", "Linda",
            "William", "Elizabeth", "David", "Barbara", "Richard", "Susan", "Joseph", "Jessica",
            "Thomas", "Sarah", "Charles", "Karen", "Christopher", "Lisa", "Daniel", "Nancy"
    );

    private static final List<String> LAST_NAMES = Arrays.asList(
            "Smith", "Johnson", "Williams", "Brown", "Jones", "Garcia", "Miller", "Davis",
            "Rodriguez", "Martinez", "Hernandez", "Lopez", "Gonzalez", "Wilson", "Anderson",
            "Thomas", "Taylor", "Moore", "Jackson", "Martin", "Lee", "Perez", "Thompson"
    );

    private static final List<String> DEPARTMENTS = Arrays.asList(
            "Engineering", "Product", "Design", "Marketing", "Sales",
            "Human Resources", "Finance", "Operations", "Customer Support", "Legal"
    );

    private static final List<String> DESIGNATIONS = Arrays.asList(
            "Intern", "Junior", "Associate", "Senior", "Lead",
            "Manager", "Senior Manager", "Director", "VP", "C-Level"
    );

    private static final List<EmployeeStatus> STATUSES = Arrays.asList(
            EmployeeStatus.ACTIVE, EmployeeStatus.ACTIVE, EmployeeStatus.ACTIVE,
            EmployeeStatus.ACTIVE, EmployeeStatus.INACTIVE, EmployeeStatus.ON_LEAVE
    );

    @Override
    public void run(String... args) {
        if (employeeRepository.count() == 0) {
            log.info("Initializing sample employee data...");
            generateSampleData(50);
            log.info("Sample data initialization complete. Created {} employees.", employeeRepository.count());
        }
    }

    private void generateSampleData(int count) {
        Random random = new Random();

        for (int i = 0; i < count; i++) {
            String firstName = FIRST_NAMES.get(random.nextInt(FIRST_NAMES.size()));
            String lastName = LAST_NAMES.get(random.nextInt(LAST_NAMES.size()));
            String department = DEPARTMENTS.get(random.nextInt(DEPARTMENTS.size()));
            String designation = DESIGNATIONS.get(random.nextInt(DESIGNATIONS.size()));
            EmployeeStatus status = STATUSES.get(random.nextInt(STATUSES.size()));

            BigDecimal baseSalary = getBaseSalary(designation);
            BigDecimal salary = baseSalary.add(BigDecimal.valueOf(random.nextInt(20000)));

            LocalDate joiningDate = LocalDate.now()
                    .minusDays(random.nextInt(365 * 5));

            Employee employee = Employee.builder()
                    .firstName(firstName)
                    .lastName(lastName)
                    .email(firstName.toLowerCase() + "." + lastName.toLowerCase() + i + "@company.com")
                    .phoneNumber("+1-" + (100 + random.nextInt(900)) + "-" +
                            (100 + random.nextInt(900)) + "-" + (1000 + random.nextInt(9000)))
                    .department(department)
                    .designation(designation)
                    .salary(salary)
                    .joiningDate(joiningDate)
                    .status(status)
                    .build();

            employeeRepository.save(employee);
        }
    }

    private BigDecimal getBaseSalary(String designation) {
        return switch (designation) {
            case "Intern" -> BigDecimal.valueOf(30000);
            case "Junior" -> BigDecimal.valueOf(50000);
            case "Associate" -> BigDecimal.valueOf(65000);
            case "Senior" -> BigDecimal.valueOf(85000);
            case "Lead" -> BigDecimal.valueOf(110000);
            case "Manager" -> BigDecimal.valueOf(130000);
            case "Senior Manager" -> BigDecimal.valueOf(150000);
            case "Director" -> BigDecimal.valueOf(180000);
            case "VP" -> BigDecimal.valueOf(220000);
            case "C-Level" -> BigDecimal.valueOf(300000);
            default -> BigDecimal.valueOf(50000);
        };
    }
}
