import { Component } from "@angular/core";

@Component({
    selector: 'app-header',
    standalone: false,
    // template:   '<h1>Hello world</h1>'
    templateUrl: './header.component.html',
    styleUrls: ['./header.component.css'] // or styleUrl:[]
})
export class HeaderComponent {}