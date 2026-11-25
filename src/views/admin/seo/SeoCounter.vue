
<script setup lang="ts">
import { onMounted, ref } from "vue";
import api from "../../../api";
import { useFetchList } from "../../../composables/useFetchList.ts";

interface Counter {
  id: number;
  name: string;
  filename: string | null;
  content: string;
  type: number;
}

const {
  items: counters,
  fetchItems: fetchCounters,
  loading,
  error,
} = useFetchList<Counter>("/admin/seo/counters");

const saving = ref(false);
const saveError = ref<string | null>(null);
const saveSuccess = ref(false);

const saveCounters = async () => {
  saving.value = true;
  saveError.value = null;
  saveSuccess.value = false;

  try {
    await api.post("/admin/seo/counters", {
      analytics: counters.value.map((counter) => ({
        name: counter.name,
        filename: counter.type === 1 ? counter.filename : "",
        content: counter.content,
        type: counter.type,
      })),
    });

    saveSuccess.value = true;
  } catch (e) {
    console.error("Ошибка сохранения счетчиков", e);
    saveError.value = "Ошибка сохранения счетчиков";
  } finally {
    saving.value = false;
  }
};

const getTypeName = (type: number) => {
  return type === 1 ? "Файл" : "Вставка в head";
};

onMounted(fetchCounters);
</script>

<template>
  <div class="p-6">
    <h2 class="text-xl font-bold mb-4">
      SEO счетчики
    </h2>

    <!-- Загрузка -->
    <div v-if="loading">
      Загрузка...
    </div>

    <!-- Ошибка загрузки -->
    <div v-else-if="error" class="text-red-500">
      {{ error }}
    </div>

    <!-- Список счетчиков -->
    <div v-else class="space-y-6">

      <div
          v-for="counter in counters"
          :key="counter.id"
          class="border rounded-lg p-4 space-y-4"
      >
        <!-- Название -->
        <div>
          <label class="block font-medium mb-1">
            Название
          </label>

          <input
              v-model="counter.name"
              type="text"
              class="border rounded p-2 w-full"
          />
        </div>

        <!-- Тип счетчика -->
        <div>
          <label class="block font-medium mb-1">
            Тип счетчика
          </label>

          <select
              v-model.number="counter.type"
              class="border rounded p-2 w-full"
          >
            <option :value="0">
              Вставка в head
            </option>

            <option :value="1">
              Файл
            </option>
          </select>
        </div>

        <!-- Имя файла -->
        <div v-if="counter.type === 1">
          <label class="block font-medium mb-1">
            Имя файла
          </label>

          <input
              v-model="counter.filename"
              type="text"
              class="border rounded p-2 w-full"
              placeholder="google_analytics.html"
          />
        </div>

        <!-- Код счетчика -->
        <div>
          <label class="block font-medium mb-1">
            Код счетчика
          </label>

          <textarea
              v-model="counter.content"
              rows="15"
              class="border rounded p-2 w-full font-mono text-sm"
          />
        </div>

        <!-- Тип -->
        <div class="text-sm text-gray-500">
          Тип: {{ getTypeName(counter.type) }}
        </div>
      </div>

      <!-- Статус сохранения -->
      <div v-if="saveSuccess" class="text-green-600">
        Все счетчики успешно сохранены
      </div>

      <div v-if="saveError" class="text-red-500">
        {{ saveError }}
      </div>

      <!-- Общая кнопка -->
      <div class="flex justify-end">
        <button
            @click="saveCounters"
            class="bg-blue-600 text-white px-6 py-2 rounded hover:bg-blue-700 disabled:opacity-50"
            :disabled="saving || counters.length === 0"
        >
          {{ saving ? "Сохранение..." : "Сохранить все" }}
        </button>
      </div>
    </div>
  </div>
</template>