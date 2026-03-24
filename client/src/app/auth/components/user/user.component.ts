import { Component, OnInit } from "@angular/core";
import { FormBuilder, FormGroup, Validators } from "@angular/forms";
import { AuthService } from "../../services/auth.service";
import { HttpErrorResponse } from "@angular/common/http";

@Component({
    selector: "app-user",
    templateUrl: "./user.component.html",
    styleUrls: ["./user.component.scss"],
})
export class UserComponent implements OnInit {
    userForm!: FormGroup;
    successMessage: string | null = null;
    errorMessage: string | null = null;

    constructor(
        private formBuilder: FormBuilder,
        private authService: AuthService
    ) {}

    ngOnInit(): void {
        this.userForm = this.formBuilder.group({
            username: ["", [Validators.required, this.noSpecialCharacters]],
            password: ["", [Validators.required, Validators.minLength(8)]],
            role: ["", [Validators.required]],
            supplierName: ["", [Validators.required]],
            email: ["", [Validators.required, Validators.email]],
        });
    }

    private noSpecialCharacters(control: any): { [key: string]: boolean } | null {
        const SPECIAL_CHARACTERS_REGEX = /[!@#$%^&*()_+{}\[\]:;<>,.?~\\/-]/;
        if (SPECIAL_CHARACTERS_REGEX.test(control.value)) {
            return { specialCharacters: true };
        }
        return null;
    }

    onSubmit(): void {
        if (this.userForm.valid) {
            this.authService.createUser(this.userForm.value).subscribe({
                next: (response) => {
                    console.log("SUCCESS RESPONSE:", response);
                    this.successMessage = "User created successfully";
                    this.errorMessage = null;
                    this.userForm.reset();
                },
                error: (error: HttpErrorResponse) => {
                    console.log("FULL ERROR:", error);
                    console.log("ERROR BODY:", error.error);

                    // Universal error handling
                    if (typeof error.error === "string") {
                        this.errorMessage = error.error;
                    } else if (error.error?.message) {
                        this.errorMessage = error.error.message;
                    } else if (error.message) {
                        this.errorMessage = error.message;
                    } else {
                        this.errorMessage = "Please fill the form correctly";
                    }

                    this.successMessage = null;
                }
            });
        } else {
            this.errorMessage = "Please fill the form correctly";
            this.successMessage = null;
        }
    }
}