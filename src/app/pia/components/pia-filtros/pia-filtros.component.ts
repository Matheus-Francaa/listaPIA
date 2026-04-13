import { Component, Output, EventEmitter } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
    selector: 'app-pia-filtros',
    templateUrl: './pia-filtros.component.html',
    styleUrls: ['./pia-filtros.component.scss'],
    standalone: true,
    imports: [CommonModule]
})
export class PiaFilterComponent {
    @Output() filtrar = new EventEmitter<any>();
}
