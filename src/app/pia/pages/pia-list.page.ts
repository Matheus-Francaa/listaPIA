import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { PiaRegistro } from '../models/pia.model';
import { PiaFilterComponent } from '../components/pia-filtros/pia-filtros.component';
import { PiaTableComponent } from '../components/pia-tabela/pia-tabela.component';
import { PiaPaginationComponent } from '../components/pia-paginacao/pia-paginacao.component';

@Component({
    selector: 'app-pia-list',
    templateUrl: './pia-list.page.html',
    standalone: true,
    imports: [CommonModule, PiaFilterComponent, PiaTableComponent, PiaPaginationComponent]
})
export class PiaListPage {
    registros: PiaRegistro[] = [];

    onFiltrar(filtros: any) {
        console.log(filtros);
    }
}
