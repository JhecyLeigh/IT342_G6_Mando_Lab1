package com.example.myapplication

import android.content.Intent
import android.os.Bundle
import android.os.Handler
import android.os.Looper
import android.widget.ImageView
import androidx.appcompat.app.AppCompatActivity

class MainActivity : AppCompatActivity() {

    // Splash screen delay in milliseconds
    private val SPLASH_DELAY: Long = 3000

    private lateinit var appLogo: ImageView
    private var isNavigated = false // Prevent multiple navigations

    override fun onCreate(savedInstanceState: Bundle?) {
        super.onCreate(savedInstanceState)
        setContentView(R.layout.activity_main)

        appLogo = findViewById(R.id.appLogo)

        // Click listener for logo
        appLogo.setOnClickListener {
            navigateToLogin()
        }

        // Automatically navigate after SPLASH_DELAY
        Handler(Looper.getMainLooper()).postDelayed({
            navigateToLogin()
        }, SPLASH_DELAY)
    }

    private fun navigateToLogin() {
        if (!isNavigated) {
            isNavigated = true
            val intent = Intent(this@MainActivity, LoginActivity::class.java)
            startActivity(intent)
            finish()
        }
    }
}
