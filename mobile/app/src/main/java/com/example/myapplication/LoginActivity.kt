package com.example.myapplication

import android.os.Bundle
import android.widget.Button
import android.widget.EditText
import android.widget.TextView
import android.widget.Toast
import androidx.appcompat.app.AppCompatActivity

class LoginActivity {

    class LoginActivity : AppCompatActivity() {

        private lateinit var etEmail: EditText
        private lateinit var etPassword: EditText
        private lateinit var btnLogin: Button
        private lateinit var tvForgotPassword: TextView

        override fun onCreate(savedInstanceState: Bundle?) {
            super.onCreate(savedInstanceState)
            setContentView(R.layout.login)

            etEmail = findViewById(R.id.etEmail)
            etPassword = findViewById(R.id.etPassword)
            btnLogin = findViewById(R.id.btnLogin)
            tvForgotPassword = findViewById(R.id.tvForgotPassword)

            btnLogin.setOnClickListener {
                val email = etEmail.text.toString().trim()
                val password = etPassword.text.toString().trim()

                if (validateInput(email, password)) {
                    Toast.makeText(this, "Login successful", Toast.LENGTH_SHORT).show()
                }
            }

            tvForgotPassword.setOnClickListener {
                Toast.makeText(this, "Forgot Password clicked", Toast.LENGTH_SHORT).show()
                // You can open a reset password activity here
            }
        }

        private fun validateInput(email: String, password: String): Boolean {
            if (email.isEmpty()) {
                etEmail.error = "Email is required"
                etEmail.requestFocus()
                return false
            }
            if (!android.util.Patterns.EMAIL_ADDRESS.matcher(email).matches()) {
                etEmail.error = "Enter a valid email"
                etEmail.requestFocus()
                return false
            }
            if (password.isEmpty()) {
                etPassword.error = "Password is required"
                etPassword.requestFocus()
                return false
            }
            if (password.length < 6) {
                etPassword.error = "Password must be at least 6 characters"
                etPassword.requestFocus()
                return false
            }
            return true
        }
    }

}