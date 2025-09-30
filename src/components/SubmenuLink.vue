<template>

        <q-item
        clickable
        tag="a"
        :to="link"
        >
        <q-item-section
          v-if="icon"
          avatar
        >
          <q-icon :name="icon" color="purple-ieen" size="md"/>
        </q-item-section>

        <q-item-section>
          <q-item-label class="text-purple-ieen label-title text-bold">{{ title }}</q-item-label>
        </q-item-section>
      </q-item>
</template>

<script>
import { defineComponent } from 'vue'

export default defineComponent(
  {

    name: 'SubmenuLink',
    props: {
      title: {
        type: String,
        required: true
      },

      caption: {
        type: String,
        default: ''
      },

      link: {
        type: String,
        default: '#'
      },
      icon: {
        type: String,
        default: ''
      }
    }
  }
)
</script>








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
}
