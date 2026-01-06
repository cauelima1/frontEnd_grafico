import { Component, signal, OnInit } from '@angular/core';
import { Chart, registerables } from 'chart.js';


@Component({
  selector: 'app-root',
  imports: [],
  templateUrl: './app.html',
  styleUrl: './app.scss'
})
export class App implements OnInit {

  ngOnInit(): void {
    Chart.register(...registerables);

    const dados = [
      { categoria: 'Eletronicos', valor: 10 },
      { categoria: 'Roupas', valor: 15 },
      { categoria: 'Alimentos', valor: 40 },
      { categoria: 'Livros', valor: 25 },
      { categoria: 'Outros', valor: 10 }
    ];


    const labels = dados.map(v => v.categoria);
    console.log(labels);
    const valores = dados.map(v => v.valor);
    console.log(valores);

    new Chart('barChart', {
      type: 'bar',
      data: {
        labels: labels,
        datasets: [{
          label: 'Categorias mais Vendidas',
          data: valores,
          backgroundColor: 'rgba(54, 162, 235, 0.6)',
        }
        ]
      },
      options: {
        responsive: true,
        scales: {
          y: {
            beginAtZero: true
          }
        }
      }
    });

  }
}
