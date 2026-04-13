import { Component, Input } from '@angular/core';
import { CommonModule } from '@angular/common';
import { PiaRegistro } from '../../models/pia.model';
import { RiscoBadgeComponent } from '../risco-badge/risco-badge.component';

@Component({
    selector: 'app-pia-tabela',
    templateUrl: './pia-tabela.component.html',
    styleUrls: ['./pia-tabela.component.scss'],
    standalone: true,
    imports: [CommonModule, RiscoBadgeComponent]
})
export class PiaTableComponent {
    @Input() dados: PiaRegistro[] = [];
}
