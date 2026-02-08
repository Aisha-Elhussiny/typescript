import { Component } from '@angular/core';

type Status = 'todo' | 'progress' | 'done';

interface Task {
  id: number;
  title: string;
  description: string;
  status: Status;
}

@Component({
  selector: 'app-root',
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
  isModalOpen = false;
  isEditMode = false;
  tasks: Task[] = [];
  currentTaskId: number | null = null;
  nextId = 1;
  openAddModal() {
    this.isEditMode = false;
    this.currentTaskId = null;
    this.isModalOpen = true;
  }

  openEditModal(task: Task) {
    this.isEditMode = true;
    this.currentTaskId = task.id;
    this.isModalOpen = true;

    setTimeout(() => {
      let title = document.getElementById('taskTitle') as HTMLInputElement;
      let desc = document.getElementById('taskDesc') as HTMLTextAreaElement;
      title.value = task.title;
      desc.value = task.description;
    });
  }

  closeModal() {
    this.isModalOpen = false;
  }

  saveTask(titleInput: HTMLInputElement, descInput: HTMLTextAreaElement) {
    let title = titleInput.value.trim();
    let desc = descInput.value.trim();

    if (!title) return;

    if (this.isEditMode && this.currentTaskId !== null) {
      let t = this.tasks.find(x => x.id === this.currentTaskId);
      if (!t) return;
      t.title = title;
      t.description = desc;
    } else {
      this.tasks.push({
        id: this.nextId++,
        title,
        description: desc,
        status: 'todo'
      });
    }

    titleInput.value = '';
    descInput.value = '';
    this.closeModal();
  }

  deleteTask(id: number) {
    this.tasks = this.tasks.filter(t => t.id !== id);
  }

  setStatus(id: number, status: Status) {
    let t = this.tasks.find(x => x.id === id);
    if (!t) return;
    t.status = status;
  }

  get todoTasks() {
    return this.tasks.filter(t => t.status === 'todo');
  }

  get progressTasks() {
    return this.tasks.filter(t => t.status === 'progress');
  }

  get doneTasks() {
    return this.tasks.filter(t => t.status === 'done');
  }
}
