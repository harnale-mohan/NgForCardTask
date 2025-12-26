import { Component } from '@angular/core';
import { employees, movies, postData, products, students } from './shared/components/posts';
import { Iemployees, Imovies, Ipost, Iproducts, Istd } from './shared/models/posts';

@Component({
  selector: 'app-root',
  templateUrl: './app.component.html',
  styleUrls: ['./app.component.scss']
})
export class AppComponent {
  title = 'NgForCardTask';

  postArr: Array<Ipost> = postData;

  studentArr: Array<Istd> = students;

  moviesArr: Array<Imovies> = movies;

  productsArr: Array<Iproducts> = products;

  employeeArr: Array<Iemployees> = employees;
}
