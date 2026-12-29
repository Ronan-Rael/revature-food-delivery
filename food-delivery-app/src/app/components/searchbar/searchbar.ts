import { Component, input, output, signal } from '@angular/core';

@Component({
  imports: [],
  selector: 'app-searchbar',
  styleUrl: './searchbar.css',
  templateUrl: './searchbar.html',
})
export class Searchbar {

  searchQuery = output<string>();

  placeholder = input<string>("Search items...");

  notifyParent(query: string){
    this.searchQuery.emit(query);
  }
}
