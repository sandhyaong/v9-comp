
import { BaseURL } from '../../config';

export const TestimonialsController = {
  GetAllTestimonials: BaseURL + `/api/Testimonials/GetAllTestimonials`,
  GetTestimonialDetails: BaseURL + `/api/Testimonials/GetTestimonialDetails`,
  CreateTestimonial: BaseURL + `/api/Testimonials/CreateTestimonial`,
  UpdateTestimonial: BaseURL + `/api/Testimonials/UpdateTestimonial`,
  RemoveTestimonial: BaseURL + `/api/Testimonials/RemoveTestimonial`,
  RemoveMultipleTestimonial: BaseURL + `/api/Testimonials/RemoveMultipleTestimonial`
}