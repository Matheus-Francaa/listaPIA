import { Component, Input } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
    selector: 'app-risco-badge',
    templateUrl: './risco-badge.component.html',
    styleUrls: ['./risco-badge.component.scss'],
    standalone: true,
    imports: [CommonModule]
})
export class RiscoBadgeComponent {
    @Input() risco: 'ALTO' | 'MEDIO' | 'BAIXO' = 'BAIXO';
}
