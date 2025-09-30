<template>
  <q-layout view="lHh Lpr lFf" >
    <q-header elevated class="bg-purple-ieen">
      <q-toolbar>
        <q-btn
          flat
          round
          dense
          icon="menu"
          aria-label="Menu"
          @click="drawer = !drawer"
        />
        <q-toolbar-title>
          Sistema de Usuarios
        </q-toolbar-title>
        <q-btn flat round dense icon="apps" @click="show" />
      </q-toolbar>
    </q-header>
    <q-footer reveal bordered class="bg-purple-ieen">
        <q-toolbar>
          <q-toolbar-title>
            <div>&#169; Unidad de Informática y Estadística Electoral</div>
          </q-toolbar-title>
        </q-toolbar>
      </q-footer>

    <q-drawer
      v-model="drawer"
      show-if-above
      :width="300"
      :breakpoint="1024"
      class="text-black"
    >

      <q-scroll-area style="height: calc(100% - 150px); margin-top: 150px; border-right: 1px solid #ddd">
        <q-list style="border-right: 1px solid #ddd">
          <q-item
            v-if="ListaPrincipal.length > 0"
            clickable
            tag="a"
            :to="{name:'CatalogosPrincipal'}"
          >
            <q-item-section
            avatar
            >
            <q-icon name="menu_book" color="purple-ieen" size="md"/>
          </q-item-section>
            <q-item-section>
              <q-item-label class="text-purple-ieen label-title text-bold">CATALOGOS PRINCIPALES</q-item-label>
            </q-item-section>
          </q-item>
          <q-item
            v-if="ListaPer.length > 0"
            clickable
            tag="a"
            :to="{name:'CatalogosPermisos'}"
          >
            <q-item-section
            avatar
            >
            <q-icon name="menu_book" color="purple-ieen" size="md"/>
          </q-item-section>
            <q-item-section>
              <q-item-label class="text-purple-ieen label-title text-bold">CATALOGOS DE PERMISOS</q-item-label>
            </q-item-section>
          </q-item>
          <q-item
            v-if="ListaIEEN.length > 0"
            clickable
            tag="a"
            :to="{name:'CatalogosUsuariosIEEN'}"
          >
            <q-item-section
            avatar
            >
            <q-icon name="person" color="purple-ieen" size="md"/>
          </q-item-section>
            <q-item-section>
              <q-item-label class="text-purple-ieen label-title text-bold">USUARIOS</q-item-label>
            </q-item-section>
          </q-item>


        </q-list>
      </q-scroll-area>
      <q-img class="absolute-top" src="~assets/FondoIEEBC1.jpg" style="height: 150px" >
          <div class="bg-transparent">
            <div class="text-weight-bold  text-black">
              <br/>
              Bienvenido(a) {{usuario}}
            </div>
          </div>
        </q-img>
    </q-drawer>

    <q-page-container>
      <router-view />
    </q-page-container>
  </q-layout>
</template>
<style lang="scss">
    .text-purple-ieen{
        color:#722282 !important;
    }
    .bg-purple-ieen{
        background: #722282 !important;
    }
    .text-purple-ieen-1{
        color:#722282 !important;
    }
    .bg-purple-ieen-1{
        background: #722282 !important;
    }
    .text-purple-ieen-2{
        color:#a25eb5 !important;
    }
    .bg-purple-ieen-2{
        background: #a25eb5 !important;
    }
    .text-purple-ieen-3{
        color:#bb83ca !important;
    }
    .bg-purple-ieen-3{
        background: #bb83ca !important;
    }
    .text-pink-ieen-1{
        color:#b32572 !important;
    }
    .bg-pink-ieen-1{
        background: #b32572 !important;
    }
    .text-pink-ieen-2{
        color:#cc5599 !important;
    }
    .bg-pink-ieen-2{
        background: #cc5599 !important;
    }
    .text-pink-ieen-3{
        color:#dd85ba !important;
    }
    .bg-pink-ieen-3{
        background: #dd85ba !important;
    }
    .text-gray-ieen-1{
        color:#76777a !important;
    }
    .bg-gray-ieen-1{
        background: #76777a !important;
    }
    .text-gray-ieen-2{
        color:#98989a !important;
    }
    .bg-gray-ieen-2{
        background: #98989a !important;
    }
    .text-gray-ieen-3{
        color:#b1b1b1 !important;
    }
    .bg-gray-ieen-3{
        background: #b1b1b1 !important;
    }

</style>
<script>
import EssentialLink from 'components/EssentialLink.vue'
import SubmenuLink from 'components/SubmenuLink.vue'
//const linksList = []
const submenulist = []
 /*{
    title: 'CATÁLOGOS PRINCIPALES',
    icon: 'menu_book',
    link: {name:'CatalogosPrincipal'}
  },
  {
    title: 'CATÁLOGOS DE PERMISOS',
    icon: 'menu_book',
    link: {name:'CatalogosPermisos'}
  },

]*/
import { defineComponent, ref,onBeforeMount } from 'vue'
import { useQuasar } from 'quasar'
import { useStore } from 'vuex'
import { useRouter, useRoute } from 'vue-router'
export default defineComponent({
  name: 'MainLayout',

  components: {
    //EssentialLink,
    //SubmenuLink
  },

  setup () {
    const $q = useQuasar()
    const store = useStore()
    const route = useRoute()
    const router = useRouter()
    const leftDrawerOpen = ref(false)
    const ListaPrincipal = ref([])
    const ListaPer = ref([])
    const ListaIEEN = ref([])
    const ListaPP = ref([])
    const ListaCiudadano = ref([])
    const ListaBitacora = ref([])
    const Apps = ref({})
    const usuario = ref("")
    onBeforeMount(async()=>{

      if(route.query.key){
        localStorage.setItem("token", route.query.key)
      }
      if (route.query.sistema) {
        localStorage.setItem("sistema", route.query.sistema);
      }

      if (route.query.usr) {
        localStorage.setItem("usuario", route.query.usr);
        usuario.value = localStorage.getItem("usuario");
      } else {
        if (localStorage.getItem("usuario") != null) {
          usuario.value = localStorage.getItem("usuario");
        }
      }
      const Primer = await Permisos()
      const Segundo = await AccesosPermisos()
    })

      const Permisos = async()=>{
      const {success} =  await store.dispatch('auth/GeneraPermisos')
      const cargaIconos =  await store.dispatch('auth/ListadoApps')
      console.log(success)
      ListaPrincipal.value = store.getters['auth/CatalogosPrincipal']
      ListaPer.value = store.getters['auth/CatalogosPermisos']
      ListaIEEN.value = store.getters['auth/CatalogosPermisos']
      ListaCiudadano.value = store.getters['auth/CatalogosPermisos']
      ListaPP.value = store.getters['auth/CatalogosPermisos']
      ListaBitacora.value = store.getters['auth/Bitacora']
      Apps.value = store.getters['auth/Apps']
      //ListaIEEN.value = store.getters['auth/CatalogosUsuariosIEEN']
      //ListaCiudadano.value = store.getters['auth/CatalogosUsuariosCiudadano']
      //ListaPP.value = store.getters['auth/CatalogosUsuariosPP']
      console.log("Esto es primero")
    }

    const AccesosPermisos = async()=>{
      console.log("Esto es segundo", ListaPrincipal.value.length, " - ", ListaPer.value.length)
      /*if(ListaPrincipal.value.length > 0){
        linksList.push({
          title: 'CATÁLOGOS PRINCIPALES',
          icon: 'menu_book',
          link: {name:'CatalogosPrincipal'}
        })

      }*/
      /*if(ListaPer.value.length > 0){
        linksList.push({
          title: 'CATÁLOGOS DE PERMISOS',
          icon: 'menu_book',
          open: true,
          link: {name:'CatalogosPermisos'}
        })

      }
      if(ListaIEEN.value.length > 0){
        submenulist.push({
          title: 'Usuarios IEEN',
          icon: 'person',
          link: {name:'CatalogosUsuariosIEEN'}
        })
      }
      if(ListaCiudadano.value.length > 0){
        submenulist.push({
          title: 'Usuarios Ciudadanos',
          icon: 'groups',
          link: {name:'CatalogosUsuariosCiudadania'}
        })
      }
      if(ListaPP.value.length > 0){
        submenulist.push({
          title: 'Usuarios Partidos Politicos',
          icon: 'category',
          link: {name:'CatalogosUsuariosPP'}
        })
      }*/


    }


    const LogOut = async () => {
      $q.dialog({
        title: '¿Que acción desea realizar?',
        icon: 'Warning',
        ok:{
          color: 'purple-6',
          label: 'Cerrar sesión'
        },
        cancel:{
          color: 'purple-6',
          label: 'Ir a universo IEEN'
        },
        persistent: true,
      }).onOk(() => {
        $q.localStorage.remove("token")
        window.location = "http://oficialia-de-partes.ieebc.mx:9099/?return=false#"
        //window.location = "http://sistema.ieenayarit.org:9171/?return=false#"
        //window.location = "http://192.168.0.124:8081/#/?return=false"
      })
      .onCancel(()=>{
      window.location = "http://oficialia-de-partes.ieebc.mx:9099/?return=true#"
       //window.location = "http://sistema.ieenayarit.org:9171/?return=true#"
        //window.location = "http://192.168.0.124:8081?return=true"
      })
    }
    const show = () => {
      $q.bottomSheet({
        message: "Aplicaciones",
        grid: true,
        actions: Apps.value,
      }).onOk((action) => {
        if (action.label == "Cerrar sesión") {
          localStorage.clear();
          window.location = "http://sistema.ieenayarit.org:9271?return=false";
          //window.location = "http://sistema.ieenayarit.org:9171?return=false";
        } else if (action.label == "Ir a universo") {
          window.location = "http://sistema.ieenayarit.org:9271?return=true";
          //window.location = "http://sistema.ieenayarit.org:9171?return=true";
        } else {
          window.location =
            action.url +
            `/#/?key=${localStorage.getItem("token")}&sistema=${
              action.id
            }&usr=${localStorage.getItem("usuario")}`;
        }
      });
    };

    return {
      leftDrawerOpen,
      //essentialLinks: linksList,
      submenu: submenulist,
       drawer: ref(false),
       miniState: ref(false),
       LogOut,
       ListaPrincipal,
       ListaPer,
       show,
       ListaIEEN,
       ListaCiudadano,
       ListaPP,
       ListaBitacora,
       usuario,
      toggleLeftDrawer () {
        leftDrawerOpen.value = !leftDrawerOpen.value

      }
    }
  }
})
</script>
