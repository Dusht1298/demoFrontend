import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root',
})
export class EmployeeService {
    private baseUrl = 'http://localhost:8080/api/employees';

    //private baseUrl = "http://16.171.44.28:8080/api/employees";

    constructor(private http: HttpClient) {}

    // GET Employees
    getEmployees(): Observable<any> {
      return this.http.get(`${this.baseUrl}/getAllEmployees`);
    }

    // ADD Employee
    addEmployee(emp: any): Observable<any> {
      return this.http.post(`${this.baseUrl}/addEmployee`, emp);
    }

    // GET Employee by ID
    getEmployee(id: number): Observable<any> {
      return this.http.get(`${this.baseUrl}/getEmployee/${id}`);
    }

    // UPDATE Employee
    updateEmployee(emp: any): Observable<any> {
      return this.http.put(`${this.baseUrl}/updateEmployee`, emp);
    }

    // DELETE Employee
    deleteEmployee(id: number): Observable<any> {
      return this.http.delete(`${this.baseUrl}/deleteEmployee/${id}`);
    }

}
