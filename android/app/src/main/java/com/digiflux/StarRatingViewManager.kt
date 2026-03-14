package com.digiflux

import android.widget.RatingBar
import com.facebook.react.uimanager.SimpleViewManager
import com.facebook.react.uimanager.ThemedReactContext
import com.facebook.react.uimanager.annotations.ReactProp

class StarRatingViewManager : SimpleViewManager<RatingBar>() {

    override fun getName(): String {
        return "StarRatingView"
    }

    override fun createViewInstance(reactContext: ThemedReactContext): RatingBar {
        return RatingBar(reactContext).apply {
            numStars = 5
            stepSize = 0.1f
        }
    }

    @ReactProp(name = "rating")
    fun setRating(view: RatingBar, rating: Float) {
        view.rating = rating
    }
}