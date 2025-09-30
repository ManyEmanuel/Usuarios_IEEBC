
const routes = [
  {

    path: '/',
    name:'home',
    /*beforeEnter: async (to, from, next) =>{
      const {success} =  await store.dispatch('auth/GeneraPermisos')
      console.log(success)
      if(success === true)
      {
        next()
      }

    },*/
    component: () => import('layouts/MainLayout.vue'),

    children: [
      { path: '', component: () => import('pages/Index.vue') },
      { path: '/CatalogosPrincipal', name:'CatalogosPrincipal',component: () => import('src/pages/Principal/CatalogosPrincipal.vue') },


      { path: '/CatalogosPermisos', name:'CatalogosPermisos',component: () => import('src/pages/Principal/CatalogosPermisos.vue') },
      { path: '/CatalogosUsuariosIEEN', name:'CatalogosUsuariosIEEN',component: () => import('src/pages/Principal/CatalogosUsuariosIEEN.vue') },
     
    ]
  },

  // Always leave this as last one,
  // but you can also remove it
  {
    path: '/:catchAll(.*)*',
    component: () => import('pages/Error404.vue')
  }
]

export default routes
