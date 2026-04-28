// import { Component, signal } from '@angular/core';
// import { RouterOutlet } from '@angular/router';

// @Component({
//   selector: 'app-root',
//   imports: [RouterOutlet],
//   templateUrl: './app.html',
//   styleUrl: './app.css'
// })
// export class App {
//   protected readonly title = signal('projeto1');
// }
import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './app.html',
  styleUrl: './app.css',
})
export class App {
    products = [
    {
      title: 'Café Tradicional',
      desc: 'Experiência única que une tradição com grãos selecionados. Sabor intenso, aroma marcante e qualidade em cada xícara.',
      specs: { type: '100% Arábica', roast: 'Média', origin: 'Regiões do Brasil' },
      image: 'images/trad.png'
    },
    {
      title: 'Café Extra Forte',
      desc: 'Grãos rigorosamente selecionados para um paladar exigente. Notas frutadas e doçura natural.',
      specs: { type: 'Arábica Especial', roast: 'Média-Clara', origin: 'Sul de Minas' },
      image: 'images/extra_forte.png' // CORRIGIDO: de \ para /
    },
    {
      title: 'Café Gourmet',
      desc: 'O ápice da nossa produção. Um café complexo, com finalização longa e prazerosa.',
      specs: { type: 'Micro-lote', roast: 'Média', origin: 'Cerrado Mineiro' },
      image: 'images/cafe_choc.png' // CORRIGIDO: de \ para /
    }
  ];

  currentIndex = 0;
  isAnimating = false;

  get currentProduct() {
    return this.products[this.currentIndex];
  }

  next() {
    if (this.isAnimating) return;
    this.triggerAnimation();
    this.currentIndex = (this.currentIndex + 1) % this.products.length;
  }

  prev() {
    if (this.isAnimating) return;
    this.triggerAnimation();
    this.currentIndex = (this.currentIndex - 1 + this.products.length) % this.products.length;
  }

  triggerAnimation() {
    this.isAnimating = true;
    setTimeout(() => {
      this.isAnimating = false;
    }, 400);
  }
}