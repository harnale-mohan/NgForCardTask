export interface Ipost{
    userId: number;
    id: number;
    title: string;
    body: string;
}

export interface Istd{
    fname: string;
    lname: string;
    email: string;
    contact: number;
    stdId: string;
}

export interface Imovies{
    movieId: string;
    title: string;
    genre:string;
    rating: number;
    releaseYear: number
}

export interface Iproducts{
    productId: string;
    name: string;
    category: string;
    price: number;
    inStock: boolean;
}

export interface Iorders{
    orderId: string;
    customerName: string;
    totalAmount: number;
    status: string;
    paymentMode: string;
}

export interface Iemployees{
    id: number;
    name: string;
    role: string;
    experience: number;
}
