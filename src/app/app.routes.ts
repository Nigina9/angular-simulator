import { Routes } from '@angular/router';
import { postResolver } from './features/posts/post.resolver';
import { authGuard } from './core/auth/auth.guard';
import { productResolver } from './features/products/product.resolver';

export const routes: Routes = [
  {
    path: '',
    canActivate: [authGuard],
    loadComponent: () => import('./core/layout/layout/layout.component').then((c) => c.LayoutComponent),
    children: [
      {
        path: '',
        loadComponent: () => import('./features/home/home-page/home-page.component').then((c) => c.HomePageComponent)
      },
      {
        path: 'posts',
        loadComponent: () => import('./features/posts/posts.component').then((c) => c.PostsComponent)
      },
      {
        path: 'posts/create',
        loadComponent: () =>
          import('./features/posts/post-create/post-create.component').then((c) => c.PostCreateComponent)
      },
      {
        path: 'posts/:id',
        resolve: { post: postResolver },
        loadComponent: () =>
          import('./features/posts/post-detail/post-detail.component').then((c) => c.PostDetailComponent)
      },
      {
        path: 'users-page',
        loadComponent: () => import('./features/users/users-page/users-page.component').then((c) => c.UsersPageComponent)
      },
      {
        path: 'products',
        loadComponent: () => import('./features/products/products/products.component').then((c) => c.ProductsComponent)
      },
      {
        path: 'products/:id',
        resolve: { product: productResolver },
        loadComponent: () => import('./features/products/product-detail/product-detail.component').then((c) => c.ProductDetailComponent)
      },
      {
        path: 'cart',
        loadComponent: () => import('./features/cart/cart/cart.component').then((c) => c.CartComponent)
      },
      {
        path: 'recipes',
        loadComponent: () => import('./features/recipes/recipes/recipes.component').then((c) => c.RecipesComponent)
      },
      {
        path: 'quotes',
        loadComponent: () => import('./features/quotes/quotes/quotes.component').then((c) => c.QuotesComponent)
      }
    ]
  },
  {
    path: 'login',
    loadComponent: () => import('./features/auth/login/login.component').then((c) => c.LoginComponent)
  },
  {
    path: '**',
    loadComponent: () => import('./features/not-found/not-found-page/not-found-page.component').then((c) => c.NotFoundPageComponent)
  }
];
