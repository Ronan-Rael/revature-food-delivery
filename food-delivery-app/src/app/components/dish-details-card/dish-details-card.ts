import { Component, computed, inject, input } from '@angular/core';
import { toSignal } from '@angular/core/rxjs-interop';
import { Dish } from '../../models/dish';
import { CurrencyPipe } from '@angular/common';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { Tag } from '../tag/tag';
import { VegBadge } from '../veg-badge/veg-badge';


@Component({
  imports: [CurrencyPipe, ReactiveFormsModule, Tag, VegBadge],
  selector: 'app-dish-details-card',
  styleUrl: './dish-details-card.css',
  templateUrl: './dish-details-card.html',
})
export class DishDetailsCard {
  private readonly formBuilder = inject(FormBuilder);

  dish = input.required<Dish>();
  restaurantName = input('');

  readonly cartForm = this.formBuilder.nonNullable.group({
    quantity: [1, [Validators.required, Validators.min(1)]],
  });

  private readonly quantity = toSignal(this.cartForm.controls.quantity.valueChanges, {
    initialValue: this.cartForm.controls.quantity.value,
  });

  // An emptied input emits null and a typed value can be negative, so clamp at zero.
  readonly totalCost = computed(() => this.dish().price * Math.max(0, this.quantity() ?? 0));

  updateQuantity(change: number): void {
    const quantity = this.cartForm.controls.quantity.value;
    this.cartForm.controls.quantity.setValue(Math.max(1, quantity + change));
  }

  addToCart(): void {
    if (this.cartForm.invalid) {
      return;
    }

    console.log('Add to cart:', this.cartForm.getRawValue());
  }
}
