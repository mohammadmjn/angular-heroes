import { Component, OnInit } from '@angular/core';

import { Hero } from '../hero';
import { HeroService } from "../hero.service";

@Component({
  standalone: false,
  selector: 'app-heroes',
  templateUrl: './heroes.component.html',
  styleUrls: ['./heroes.component.css']
})
export class HeroesComponent implements OnInit {

  heroes!: Hero[];

  constructor(private heroService: HeroService) { }

  ngOnInit(): void {
    this.getHeroes();
  }

  getHeroes(): void {
    this.heroService.getHeroes()
      .subscribe(subs_heroes => this.heroes = subs_heroes)
  }

  add(name: string): void {
    name = name.trim();
    this.heroService.addHero({ name } as Hero)
      .subscribe(hero => {
        this.heroes.push(hero);
      });
  }

  delete(hero: Hero): void {
    this.heroes = this.heroes.filter(current_hero => (current_hero !== hero))
    this.heroService.deleteHero(hero).subscribe();
  }
}
