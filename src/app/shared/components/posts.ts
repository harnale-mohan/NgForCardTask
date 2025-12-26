import { Iemployees, Imovies, Iorders, Ipost, Iproducts, Istd } from "../models/posts";

export let postData : Array<Ipost>= [
  {
    "userId": 1,
    "id": 1,
    "title": "sunt aut facere repellat provident occaecati excepturi optio reprehenderit",
    "body": "quia et suscipit\nsuscipit recusandae consequuntur expedita et cum\nreprehenderit molestiae ut ut quas totam\nnostrum rerum est autem sunt rem eveniet architecto"
  },
  {
    "userId": 1,
    "id": 2,
    "title": "qui est esse",
    "body": "est rerum tempore vitae\nsequi sint nihil reprehenderit dolor beatae ea dolores neque\nfugiat blanditiis voluptate porro vel nihil molestiae ut reiciendis\nqui aperiam non debitis possimus qui neque nisi nulla"
  },
  {
    "userId": 1,
    "id": 3,
    "title": "ea molestias quasi exercitationem repellat qui ipsa sit aut",
    "body": "et iusto sed quo iure\nvoluptatem occaecati omnis eligendi aut ad\nvoluptatem doloribus vel accusantium quis pariatur\nmolestiae porro eius odio et labore et velit aut"
  },
  {
    "userId": 1,
    "id": 4,
    "title": "eum et est occaecati",
    "body": "ullam et saepe reiciendis voluptatem adipisci\nsit amet autem assumenda provident rerum culpa\nquis hic commodi nesciunt rem tenetur doloremque ipsam iure\nquis sunt voluptatem rerum illo velit"
  },
]

 export let students : Array<Istd> = [
  {
    fname: "Rahul",
    lname: "Patil",
    email: "rahul.patil@gmail.com",
    contact: 9876543210,
    stdId: "STD001"
  },
  {
    fname: "Sneha",
    lname: "Shinde",
    email: "sneha.shinde@gmail.com",
    contact: 9123456789,
    stdId: "STD002"
  },
  {
    fname: "Amit",
    lname: "Deshmukh",
    email: "amit.d@gmail.com",
    contact: 9988776655,
    stdId: "STD003"
  },
  {
    fname: "Pooja",
    lname: "Kulkarni",
    email: "pooja.k@gmail.com",
    contact: 9090909090,
    stdId: "STD004"
  },
  {
    fname: "Vikas",
    lname: "Jadhav",
    email: "vikas.j@gmail.com",
    contact: 9012345678,
    stdId: "STD005"
  }
];

export let movies: Array<Imovies> = [
  {
    movieId: "M01",
    title: "Inception",
    genre: "Sci-Fi",
    rating: 8.8,
    releaseYear: 2010
  },
  {
    movieId: "M02",
    title: "KGF",
    genre: "Action",
    rating: 8.2,
    releaseYear: 2022
  },
  {
    movieId: "M03",
    title: "3 Idiots",
    genre: "Drama",
    rating: 8.4,
    releaseYear: 2009
  },
   {
    movieId: "M04",
    title: "Avatar",
    genre: "Action",
    rating: 8.2,
    releaseYear: 2025
  },
  {
    movieId: "M05",
    title: "A Working Man",
    genre: "Drama",
    rating: 8.4,
    releaseYear: 2010
  }
];

export let products: Array<Iproducts> = [
  {
    productId: "P01",
    name: "Laptop",
    category: "Electronics",
    price: 55000,
    inStock: true
  },
  {
    productId: "P02",
    name: "Mobile",
    category: "Electronics",
    price: 18000,
    inStock: false
  },
  {
    productId: "P03",
    name: "Headphones",
    category: "Accessories",
    price: 2500,
    inStock: true
  },
  {
    productId: "P04",
    name: "Tab",
    category: "Electronics",
    price: 18000,
    inStock: false
  },
  {
    productId: "P05",
    name: "Charger",
    category: "Accessories",
    price: 2500,
    inStock: true
  }
];

export let orders: Array<Iorders> = [
  {
    orderId: "O1001",
    customerName: "Rahul",
    totalAmount: 1200,
    status: "Delivered",
    paymentMode: "UPI"
  },
  {
    orderId: "O1002",
    customerName: "Sneha",
    totalAmount: 3400,
    status: "Pending",
    paymentMode: "Card"
  },
  {
    orderId: "O1003",
    customerName: "Amit",
    totalAmount: 799,
    status: "Cancelled",
    paymentMode: "COD"
  }
];

export let employees: Array<Iemployees> = [
  {
    id: 1,
    name: "Amit",
    role: "Frontend Developer",
    experience: 2
  },
  {
    id: 2,
    name: "Rohit",
    role: "Backend Developer",
    experience: 3
  },
  {
    id: 3,
    name: "Sneha",
    role: "UI Designer",
    experience: 1
  },
  {
    id: 4,
    name: "Pooja",
    role: "QA Engineer",
    experience: 4
  },
  {
    id: 5,
    name: "Rahul",
    role: "Full Stack Developer",
    experience: 5
  }
];
