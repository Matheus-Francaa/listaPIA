import { Component } from '@angular/core';
import { PiaListPage } from './pia/pages/pia-list.page';

@Component({
    selector: 'app-root',
    templateUrl: './app.component.html',
    styleUrls: ['./app.component.scss'],
    standalone: true,
    imports: [PiaListPage]
})
export class AppComponent {
    title = 'PIA - Pessoas de Interesse Antifraude';
}
