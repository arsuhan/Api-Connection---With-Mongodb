<script setup>
import { onMounted, reactive } from "vue"

const state = reactive({
  todo: [],
  loading: false,
  isVisibleForm: false,
  formData:{
    title: '',
    description: '',
    complited: false
  },
  formEdit: false
})

async function getTodo() {
  state.loading = true;
  const url = "http://localhost:3000/todo";
  try {
    const response = await fetch(url);
    const json = await response.json();
    console.log('get todo!', json);
    state.loading = false;
    return json || [];
  } catch (error) {
    state.loading = false;
    console.error(error.message);
  }
}

const deleteTodo = async (id) => {

  state.loading = true;
  const url = `http://localhost:3000/todo/${id}`;
  const response = await fetch(url, {method: 'DELETE'});

  if (!response.ok) {
    state.loading = false;
      throw new Error(`Response status: ${response.status || 400}`);
    }

    console.log(`response status: ${response.status || 400}`);
    state.todo = await getTodo()

}

const submitTodo = async (flag) => {
  state.loading = true;
  console.log('submitTodo', flag);
  if (flag === true) {

    const url = `http://localhost:3000/todo`;
  const response = await fetch(url,
  { method: 'POST', 
  headers: {
    "Content-Type": "application/json"
  }, 
  body: JSON.stringify(state.formData) }
);

  if (!response.ok) {
    state.loading = false;
      throw new Error(`Response status: ${response.status || 400}`);
    }

    console.log(`response delete`, response.json);
    state.todo = await getTodo()
    state.formData = {
      title: '',
      description: '',
      complited: false
    }
    state.loading = false;
    state.isVisibleForm = false 
  }
  if (flag === false) {
    console.log("update data of todo: call api and update the data")

    //call api and update the data
    
  }
}

const updateTodo = async (todo) => {
    state.formEdit = true;
    state.loading = true;
    state.isVisibleForm = true;
    state.formData.title = todo.title;
    state.formData.description = todo.description;
    state.formData.complited = todo.complited;
  
    //
    await submitTodo(false)
  state.loading = false;
}

onMounted(async () => {
  state.todo = await getTodo();
  // console.log("API Response:", data)
})

</script>

<template>
  <main class="bg-gray-300 h-full">
      <section class="p-2">
        <section class="h-auto py-10 flex justify-center items-center bg-gradient-to-r from-cyan-900 to-cyan-800">
          <p class="text-[48px] font-bold text-white">Todo Application</p>

        </section>

        <section class="container mx-auto px-6">
          <section class="py-8 w-full">
            <section class="w-full flex justify-center">
              <section class="flex justify-center w-3/6">
                <button class="px-8 py-2 bg-green-900 hover:bg-green-950 rounded shadow mx-2 text-[20px] text-white">Today</button>
                <button class="px-8 py-2 bg-gray-800 hover:bg-gray-900 rounded shadow mx-2 text-[20px] text-white">Pending</button>
                <button class="px-8 py-2 bg-gray-700 hover:bg-gray-800 rounded shadow mx-2 text-[20px] text-white">Completed</button>
              </section>

            </section>
            <section class="py-8 p-28">
              <section class="flex justify-between items-center">
                <section>
                  <p class="text-[30px] font-extrabold">Task</p>
                  
                  <section v-if="state.isVisibleForm" class="w-full border rounded-sm">
                      
                    <input class="px-2" type="checkbox" @click="state.formData.complited = !state.formData.complited">
                      <input class="px-2 mx-2 border" type="text" v-model="state.formData.title" placeholder="title">
                      <input class="px-2 mx-2 border" type="text" v-model="state.formData.description" placeholder="description">
                      <input @click="state.formEdit ? submitTodo(false) : submitTodo(true)" class=" bg-fuchsia-700 hover:bg-fuchsia-800 px-4 py-2 rounded text-white font-bold" type="submit" value="submit">

                    </section>
                </section>
                <button @click="state.isVisibleForm = !state.isVisibleForm" class="px-3.5 py-2 bg-green-900 hover:bg-green-800 rounded shadow mx-2 text-[18px] text-white font-semibold">{{ state.isVisibleForm ? 'Hide Form' : '+Add Task' }}</button>
              </section>
              <section v-if="state.loading" class="text-black">
                  loading ..........................
              </section>

              <section v-if="state.todo.length > 0" class="py-6">
                <section v-for="todo in state.todo" :key="todo._id" class="mb-2 py-2.5 flex justify-between px-2 items-center rounded-lg bg-white">
                  
                  <section class="flex px-1">
                    <input type="checkbox" class="px-2" >
                    <p class="text-[16px] px-2 font-bold">{{ todo.title ?? todo.title }}</p>
                  </section>

                  <section>
                    <p class="text-[16px] px-2">{{ todo.description ?? todo.description }}</p>
                  </section>

                  <section>
                    <p class="text-[16px] px-2">{{ new Date(todo.timestamp).toDateString() }}</p>
                  </section>
                
                  <section class="">
                    <button @click="updateTodo(todo)" class="px-5 py-1 bg-gray-900 hover:bg-gray-950 rounded shadow mx-2 text-[16px] text-white">Edit</button>
                    <button @click="deleteTodo(todo._id)" class="px-5 py-1 bg-red-700 hover:bg-red-800 rounded shadow mx-2 text-[16px] text-white">Detete</button>
                  </section>

                </section>
              </section>
            </section>
            
          </section>
        </section>

      </section>
    </main>
</template>

