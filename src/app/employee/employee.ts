import { Component, OnInit, ChangeDetectorRef } from '@angular/core';
import { EmployeeService } from '../employee.service';
import { FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';
import { finalize } from 'rxjs';

@Component({
  selector: 'app-employee',
  imports: [FormsModule, CommonModule],
  templateUrl: './employee.html',
  styleUrl: './employee.css',
})
export class EmployeeComponent implements OnInit {
  employees: any[] = [];
  newEmployee: any = { name: '', email: '' };
  editingEmployee: any = null;

  constructor(private employeeService: EmployeeService, private cdr: ChangeDetectorRef) {}

  ngOnInit(): void {
    this.loadEmployees();
  }

  loadEmployees(): void {
    this.employeeService.getEmployees().subscribe(data => {
      this.employees = data;
      this.cdr.detectChanges();
    });
  }

  addEmployee(): void {
    this.employeeService.addEmployee(this.newEmployee)
      .pipe(finalize(() => this.loadEmployees()))
      .subscribe(() => {
        this.newEmployee = { name: '', email: '' };
      });
  }

  editEmployee(emp: any): void {
    this.editingEmployee = { ...emp };
  }

  updateEmployee(): void {
    this.employeeService.updateEmployee(this.editingEmployee)
      .pipe(finalize(() => this.loadEmployees()))
      .subscribe(() => {
        this.editingEmployee = null;
      });
  }

  cancelEdit(): void {
    this.editingEmployee = null;
  }

  deleteEmployee(id: number): void {
    if (confirm('Are you sure you want to delete this employee?')) {
      this.employeeService.deleteEmployee(id)
        .pipe(finalize(() => this.loadEmployees()))
        .subscribe();
    }
  }
}
