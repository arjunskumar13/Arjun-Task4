import { Component } from '@angular/core';
import { Accordian } from "../accordian/accordian";
import { Carousal } from '../carousal/carousal';


@Component({
  selector: 'app-home',
  imports: [Accordian, Carousal],
  templateUrl: './home.html',
  styleUrl: './home.css',
})
export class Home {}
