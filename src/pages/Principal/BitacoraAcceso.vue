<template>
  <div class="q-pa-md">
    <h4 class="text-center">Registro de acceso de empleados</h4><br>
  </div>
  <div class="row q-pa-sm q-gutter-md text-center">

    <div class="col-lg-12 col-md-12 col-sm-12">
      <q-table
        class="col-lg-12 col-md-12 col-sm-12"
        v-show="PLeer"
        :rows="rowsEmpleado"
        :columns="columnsBitacora"
        :filter="textbuscar"
        color="purple-ieen"
        :loading="loading"
        v-model:pagination="pagination"
      >
      <template v-slot:top-right>
        <q-input v-model="textbuscar" dense label="Buscar"  class="q-pr-md">
          <template v-slot:append>
            <q-icon v-if="textbuscar !== ''" name="close" @click="textbuscar = ''" class="cursor-pointer" />
            <q-icon v-else name="search" />
          </template>
        </q-input>
        <!--<q-btn v-show="PLeer" flat round color="purple-ieen" icon="archive" @click="exportTable"/>-->
      </template >
      </q-table>
    </div>
  </div>
</template>

<script>

import { defineComponent, ref, onBeforeMount } from 'vue';
import {useQuasar} from 'quasar'
import {api} from '../../boot/axios.js'
import {useStore} from 'vuex'
import moment from 'moment';

const columnsBitacora = [
  { name: 'empleado', align: 'center', label: 'Nombre de Empleado', field: 'empleado' },
  { name: 'fecha', align: 'center', label: 'Fecha de acceso', field: 'fecha', sortable: true, },

]


export default defineComponent({
  name: "BitacoraAcceso",
  setup() {
    const $q = useQuasar()
    const store = useStore()
    const textbuscar = ref('')
    const PRegistrar = ref(false)
    const PActualizar = ref(false)
    const PEliminar = ref(false)
    const PLeer = ref(false)
    const ListaPermiso = ref([])
    const pagination = ref({
        page: 1,
        rowsPerPage: 25,
        sortBy: 'name',
        descending: false,
        }
    )
    const rowsEmpleado = ref([])
    const getBitacora = async() =>{
      let listAccesos = await api.get('/Accesos/GetLogins',{headers:{'Authorization': 'Bearer'+' '+ $q.localStorage.getItem("token")}})
      let {data} = listAccesos.data
      data.forEach(reg => {
        console.log(typeof reg.fecha)
        let fecha = new Date(reg.fecha)
        let fechaN = moment(fecha).format("DD-MM-YYYY HH:mm")
        rowsEmpleado.value.push({
          "empleado": reg.empleado,
          "fecha": fechaN
        })
      });
    }
    onBeforeMount (async() =>{
         const Lista= store.getters['auth/PermisosObtenidos']
         const filtro = await Lista.find(elemento => elemento.nombre === "BitacoraAcceso")
         ListaPermiso.value= filtro
         console.log("Este es el listado de los permisos de este modulo", ListaPermiso.value)
         const {registrar,actualizar,eliminar,leer} = ListaPermiso.value
         PRegistrar.value = registrar
         PActualizar.value = actualizar
         PEliminar.value = eliminar
         PLeer.value = leer
         console.log("Este es el registro",registrar)
    })

    getBitacora()

    return{
      textbuscar,
      pagination,
      columnsBitacora,
      rowsEmpleado,
      PRegistrar,
      PActualizar,
      PEliminar,
      PLeer,

    }
  },
})
</script>
