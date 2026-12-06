Comprehensive Form Validator

Project Overview

The Comprehensive Form Validator is a responsive sign-up form developed with HTML, CSS, and JavaScript. It provides real-time input validation, allowing users to identify and correct errors as they complete the form rather than waiting until submission.

The project demonstrates how frontend technologies can be used to create a clear, interactive, and user-friendly form experience.

Project Objectives

The main objective is to build a sign-up form that validates user input dynamically and ensures that all required fields meet their specified conditions before allowing submission.

The form uses a visual feedback system to communicate the validity of each input.

Core Features

1. Real-Time Form Validation

The form checks user input as they type and provides immediate feedback.

* Grey: Default state before validation.
* Red: Invalid input, accompanied by an explanatory error message.
* Green: Valid input, with the error message removed.

2. Name Validation

* The field cannot be empty.
* Requires between 3 and 30 characters.
* Removes unnecessary spaces before validation.

3. Email Validation

* Checks that the email follows a valid email structure.
* Displays an error message when the format is incorrect.
* Updates immediately when the user corrects the address.

4. Password Strength Validation

The password must:

* Contain at least 8 characters.
* Include an uppercase letter.
* Include a lowercase letter.
* Include a number.
* Include a special character.

The form provides feedback to help users identify password requirements they have not yet met.

5. Confirm Password Validation

* Checks that the confirmation matches the original password.
* Automatically rechecks the confirmation if the original password is changed.

6. Show/Hide Password

Users can independently reveal or hide their password and confirmation password using the Show/Hide controls.

7. Terms and Conditions

Users must accept the Terms and Conditions checkbox before the form can be submitted.

8. Submit Button Control

* The Sign Up button remains disabled while any required field is invalid or the Terms and Conditions checkbox is unchecked.
* Once all requirements are satisfied, the button becomes active and changes to blue.

9. Successful Submission

After a valid submission:

* A success message is displayed.
* The user’s name is included in the confirmation message.
* The form resets.
* The submit button returns to its disabled state.

User Experience and Accessibility

Additional improvements were included to make the form easier to use:

* Responsive layout for different screen sizes.
* Clear validation messages displayed beneath relevant fields.
* Keyboard navigation using the Tab key.
* Keyboard interaction with the Terms and Conditions checkbox and password visibility controls.
* Accessible feedback for password validation messages.

Technologies Used

* HTML5: Provides the structure of the form.
* CSS3: Handles styling, responsive layout, and validation states.
* JavaScript: Controls validation rules, user feedback, password visibility, and form submission.

Project Structure

form-validation-project/
│
├── index.html
├── styles.css
├── script.js
└── README.md

How to Run the Project

1. Download or clone the project repository.
2. Open the project folder.
3. Open index.html in a web browser.
4. Enter information into the form to test the validation features.

No additional installation or build tools are required.

Project Scope and Limitations

This project focuses on frontend form validation and user interaction.

It does not include a backend server, database integration, password storage, or actual user account registration. The validation is performed in the browser and should not be treated as a replacement for server-side validation in a production application.

Conclusion

The Comprehensive Form Validator demonstrates the practical use of HTML, CSS, and JavaScript to build an interactive form with real-time validation, clear error handling, password-strength checks, accessibility considerations, and controlled form submission.
Testing

The form was manually tested to verify that its validation rules and interactive features work as expected.

The following areas were tested:

* Name Validation: Checked empty, short, valid, and excessively long entries.
* Email Validation: Tested invalid email formats and valid email addresses.
* Password Validation: Tested password length, uppercase and lowercase letters, numbers, and special characters.
* Confirm Password: Tested matching and mismatching passwords, including automatic revalidation when the original password changes.
* Password Visibility: Verified that the Show/Hide controls work independently for both password fields.
* Terms and Conditions: Confirmed that the submit button remains disabled until the checkbox is selected.
* Form Submission: Confirmed that successful submission displays a message and resets the form.
* Keyboard Accessibility: Tested keyboard navigation and interaction.
* Responsive Layout: Checked the form at narrower screen sizes.