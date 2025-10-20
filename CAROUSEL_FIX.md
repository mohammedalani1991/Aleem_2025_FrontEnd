# Carousel Fix Plan

## Problem
The Flowbite carousel initialization is failing because:
1. The `Carousel` class import is missing from flowbite
2. Complex manual initialization is error-prone
3. The carousels don't work properly with Vue's reactivity

## Simple Solution
Remove the Flowbite carousel JavaScript entirely and use a simple Vue-based carousel:

### Changes needed:

1. **Remove Carousel import and all initialization code**
2. **Add simple Vue methods for carousel navigation:**
   - `nextFeaturedSlide()`
   - `prevFeaturedSlide()`
   - `nextTestimonialSlide()`
   - `prevTestimonialSlide()`
   - `goToSlide(index, type)`

3. **Update template to use Vue's v-show instead of class toggling**

4. **Add @click handlers to buttons instead of data attributes**

This will give us full control and avoid all Flowbite initialization issues.

Would you like me to implement this simple solution?
