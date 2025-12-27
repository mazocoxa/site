// Inicializar o dataStorage global
window.dataStorage = dataStorage;

// Variáveis de controle
let currentEditExercise = { day: null, index: null };
let uploadedImage = null;
let selectedImageOption = 'url';

// Inicializar página
function initializePage() {
    // Atualizar data atual
    const today = new Date();
    const options = { day: '2-digit', month: '2-digit', year: 'numeric' };
    document.getElementById('current-date').textContent = `Início: ${today.toLocaleDateString('pt-BR', options)}`;
    
    // Datas da semana
    const startDate = new Date(today);
    const endDate = new Date(today);
    endDate.setDate(endDate.getDate() + 5);
    
    document.getElementById('week-dates').textContent = 
        `${formatDate(startDate)} a ${formatDate(endDate)}`;
    
    // Carregar dados salvos
    if (dataStorage.loadData()) {
        showNotification('Dados carregados do armazenamento local', 'success');
    }
    
    // Atualizar display
    updateDisplay();
    
    // Adicionar efeitos visuais
    document.querySelectorAll('.card').forEach(card => {
        card.addEventListener('click', function(e) {
            if (!e.target.classList.contains('edit-btn') && 
                !e.target.classList.contains('exercise-name') &&
                !e.target.classList.contains('editable-cell') &&
                !e.target.classList.contains('editable-field')) {
                this.style.transform = 'scale(0.99)';
                setTimeout(() => {
                    this.style.transform = '';
                }, 150);
            }
        });
    });
}

function formatDate(date) {
    return date.toLocaleDateString('pt-BR', { day: '2-digit', month: '2-digit' });
}

// Atualizar display
function updateDisplay() {
    updateIMC();
    updatePersonalInfoDisplay();
    loadWorkouts();
}

// Calcular IMC
function updateIMC() {
    const imc = (userData.weight / (userData.height * userData.height)).toFixed(2);
    document.getElementById('imc-value').textContent = `IMC: ${imc}`;
}

// Atualizar informações pessoais no display
function updatePersonalInfoDisplay() {
    document.getElementById('age-display').textContent = `${userData.age} anos`;
    document.getElementById('gender-display').textContent = userData.gender;
    document.getElementById('height-display').textContent = `${userData.height} m`;
    document.getElementById('weight-display').textContent = `${userData.weight} kg`;
}

// Carregar treinos
function loadWorkouts() {
    loadWorkoutDay('mondayThursday', 'monday-exercises');
    loadWorkoutDay('tuesdayFriday', 'tuesday-exercises');
    loadWorkoutDay('wednesdaySaturday', 'wednesday-exercises');
}

function loadWorkoutDay(dayKey, containerId) {
    const container = document.getElementById(containerId);
    container.innerHTML = '';
    
    workouts[dayKey].forEach((exercise, index) => {
        const row = document.createElement('tr');
        row.innerHTML = `
            <td>
                <div class="exercise-name" onclick="viewExercise('${dayKey}', ${index})">
                    ${exercise.name}
                    ${exercise.image ? '<i class="fas fa-image" style="margin-left: 8px; color: #4a00e0; font-size: 12px;"></i>' : ''}
                </div>
            </td>
            <td class="editable-cell rep-cell" onclick="editExercise('${dayKey}', ${index}, 'reps')">${exercise.reps}</td>
            <td class="editable-cell series-cell" onclick="editExercise('${dayKey}', ${index}, 'sets')">${exercise.sets}</td>
            <td class="editable-cell weight-cell" onclick="editExercise('${dayKey}', ${index}, 'weight')">${exercise.weight}</td>
        `;
        container.appendChild(row);
    });
}

// Funções de modal
function openModal(modalId) {
    document.getElementById(modalId).style.display = 'flex';
}

function closeModal(modalId) {
    document.getElementById(modalId).style.display = 'none';
}

// Editar informações pessoais
function openEditPersonalInfo() {
    document.getElementById('edit-age').value = userData.age;
    document.getElementById('edit-gender').value = userData.gender;
    document.getElementById('edit-height').value = userData.height;
    document.getElementById('edit-weight').value = userData.weight;
    openModal('editPersonalInfoModal');
}

function savePersonalInfo() {
    userData.age = parseInt(document.getElementById('edit-age').value);
    userData.gender = document.getElementById('edit-gender').value;
    userData.height = parseFloat(document.getElementById('edit-height').value);
    userData.weight = parseFloat(document.getElementById('edit-weight').value);
    
    updateDisplay();
    dataStorage.saveData();
    closeModal('editPersonalInfoModal');
    showNotification('Informações pessoais atualizadas e salvas!', 'success');
}

// Edição direta de campo
function editField(fieldId, label, currentValue) {
    const newValue = prompt(`Editar ${label}:`, currentValue);
    if (newValue !== null && newValue.trim() !== '') {
        switch(fieldId) {
            case 'age':
                userData.age = parseInt(newValue);
                break;
            case 'gender':
                userData.gender = newValue;
                break;
            case 'height':
                userData.height = parseFloat(newValue);
                break;
            case 'weight':
                userData.weight = parseFloat(newValue);
                break;
        }
        
        updateDisplay();
        dataStorage.saveData();
        showNotification(`${label} atualizado e salvo!`, 'success');
    }
}

// Sistema de imagens
function selectImageOption(option) {
    selectedImageOption = option;
    
    document.getElementById('urlOptionBtn').classList.remove('active');
    document.getElementById('uploadOptionBtn').classList.remove('active');
    document.getElementById('noneOptionBtn').classList.remove('active');
    document.getElementById(option + 'OptionBtn').classList.add('active');
    
    document.getElementById('urlSection').style.display = 'none';
    document.getElementById('uploadSection').style.display = 'none';
    document.getElementById('noneSection').style.display = 'none';
    document.getElementById(option + 'Section').style.display = 'block';
    
    if (option === 'none') {
        document.getElementById('edit-exercise-image').value = '';
        document.getElementById('urlPreviewContainer').style.display = 'none';
        removeUploadPreview();
    }
}

function useSampleImage(url) {
    document.getElementById('edit-exercise-image').value = url;
    previewUrlImage();
    selectImageOption('url');
}

function previewUrlImage() {
    const url = document.getElementById('edit-exercise-image').value;
    
    if (!url) {
        showNotification('Por favor, insira uma URL válida', 'warning');
        return;
    }
    
    const preview = document.getElementById('urlPreview');
    const container = document.getElementById('urlPreviewContainer');
    
    preview.src = '';
    container.style.display = 'block';
    
    const testImage = new Image();
    testImage.onload = function() {
        preview.src = url;
        container.querySelector('.remove-image-btn').style.display = 'block';
        showNotification('Imagem carregada com sucesso!', 'success');
    };
    
    testImage.onerror = function() {
        showNotification('Não foi possível carregar a imagem. Verifique a URL.', 'error');
        container.style.display = 'none';
    };
    
    testImage.src = url;
}

function removeUrlPreview() {
    document.getElementById('urlPreviewContainer').style.display = 'none';
    document.getElementById('edit-exercise-image').value = '';
}

// Upload de imagens
function handleDragOver(e) {
    e.preventDefault();
    e.stopPropagation();
    document.getElementById('uploadArea').classList.add('dragover');
}

function handleDragLeave(e) {
    e.preventDefault();
    e.stopPropagation();
    document.getElementById('uploadArea').classList.remove('dragover');
}

function handleDrop(e) {
    e.preventDefault();
    e.stopPropagation();
    document.getElementById('uploadArea').classList.remove('dragover');
    
    const files = e.dataTransfer.files;
    if (files.length > 0) {
        handleImageFile(files[0]);
    }
}

function handleFileSelect(e) {
    const file = e.target.files[0];
    if (file) {
        handleImageFile(file);
    }
}

function handleImageFile(file) {
    if (file.size > 5 * 1024 * 1024) {
        showNotification('A imagem é muito grande. Máximo: 5MB', 'error');
        return;
    }
    
    if (!file.type.match('image.*')) {
        showNotification('Por favor, selecione apenas imagens', 'error');
        return;
    }
    
    const reader = new FileReader();
    
    reader.onload = function(e) {
        uploadedImage = {
            name: file.name,
            type: file.type,
            size: file.size,
            data: e.target.result
        };
        
        const preview = document.getElementById('uploadPreview');
        const container = document.getElementById('uploadPreviewContainer');
        
        preview.src = e.target.result;
        container.style.display = 'block';
        container.querySelector('.remove-image-btn').style.display = 'block';
        
        if (selectedImageOption !== 'upload') {
            selectImageOption('upload');
        }
        
        showNotification('Imagem carregada com sucesso!', 'success');
    };
    
    reader.onerror = function() {
        showNotification('Erro ao ler o arquivo', 'error');
    };
    
    reader.readAsDataURL(file);
}

function removeUploadPreview() {
    document.getElementById('uploadPreviewContainer').style.display = 'none';
    uploadedImage = null;
    document.getElementById('fileInput').value = '';
}

// Visualizar exercício
function viewExercise(day, index) {
    const exercise = workouts[day][index];
    
    document.getElementById('exercise-modal-title').textContent = exercise.name;
    
    const placeholder = document.getElementById('exercise-placeholder');
    const gif = document.getElementById('exercise-gif');
    
    if (exercise.image) {
        if (exercise.image.startsWith('data:image') || exercise.image.startsWith('http')) {
            placeholder.style.display = 'none';
            gif.style.display = 'block';
            gif.src = exercise.image;
        } else {
            placeholder.style.display = 'flex';
            gif.style.display = 'none';
        }
    } else {
        placeholder.style.display = 'flex';
        gif.style.display = 'none';
    }
    
    const detailsContainer = document.getElementById('exercise-details');
    detailsContainer.innerHTML = `
        <div class="exercise-detail-item">
            <span style="font-weight: 600;">Repetições:</span>
            <span style="color: #e74c3c;">${exercise.reps}</span>
        </div>
        <div class="exercise-detail-item">
            <span style="font-weight: 600;">Séries:</span>
            <span style="color: #27ae60;">${exercise.sets}</span>
        </div>
        <div class="exercise-detail-item">
            <span style="font-weight: 600;">Peso:</span>
            <span style="color: #f39c12;">${exercise.weight} kg</span>
        </div>
        <div class="exercise-detail-item">
            <span style="font-weight: 600;">Dias:</span>
            <span>${getDayName(day)}</span>
        </div>
    `;
    
    openModal('exerciseModal');
}

function getDayName(day) {
    switch(day) {
        case 'mondayThursday': return 'Segunda e Quinta';
        case 'tuesdayFriday': return 'Terça e Sexta';
        case 'wednesdaySaturday': return 'Quarta e Sábado';
        default: return '';
    }
}

// Editar exercício
function editExercise(day, index, field) {
    currentEditExercise.day = day;
    currentEditExercise.index = index;
    
    const exercise = workouts[day][index];
    
    document.getElementById('edit-workout-title').textContent = `Editar ${exercise.name}`;
    document.getElementById('edit-exercise-name').value = exercise.name;
    document.getElementById('edit-exercise-reps').value = exercise.reps;
    document.getElementById('edit-exercise-sets').value = exercise.sets;
    document.getElementById('edit-exercise-weight').value = exercise.weight;
    
    uploadedImage = null;
    removeUploadPreview();
    removeUrlPreview();
    
    if (exercise.image) {
        if (exercise.image.startsWith('data:image')) {
            uploadedImage = { data: exercise.image };
            document.getElementById('uploadPreview').src = exercise.image;
            document.getElementById('uploadPreviewContainer').style.display = 'block';
            selectImageOption('upload');
        } else if (exercise.image.startsWith('http')) {
            document.getElementById('edit-exercise-image').value = exercise.image;
            document.getElementById('urlPreview').src = exercise.image;
            document.getElementById('urlPreviewContainer').style.display = 'block';
            selectImageOption('url');
        }
    } else {
        selectImageOption('none');
    }
    
    openModal('editWorkoutModal');
}

function saveExerciseEdit() {
    const day = currentEditExercise.day;
    const index = currentEditExercise.index;
    
    if (day && index !== null) {
        workouts[day][index].name = document.getElementById('edit-exercise-name').value;
        workouts[day][index].reps = document.getElementById('edit-exercise-reps').value;
        workouts[day][index].sets = parseInt(document.getElementById('edit-exercise-sets').value);
        workouts[day][index].weight = parseFloat(document.getElementById('edit-exercise-weight').value);
        
        if (selectedImageOption === 'url') {
            workouts[day][index].image = document.getElementById('edit-exercise-image').value;
        } else if (selectedImageOption === 'upload' && uploadedImage) {
            workouts[day][index].image = uploadedImage.data;
        } else {
            workouts[day][index].image = '';
        }
        
        loadWorkouts();
        dataStorage.saveData();
        closeModal('editWorkoutModal');
        
        uploadedImage = null;
        removeUploadPreview();
        
        showNotification('Exercício atualizado e salvo!', 'success');
    }
}

// Salvar todos os dados
function saveAllWorkouts() {
    if (dataStorage.saveData()) {
        showNotification('Todos os dados foram salvos com sucesso!', 'success');
    } else {
        showNotification('Erro ao salvar dados. Tente novamente.', 'error');
    }
}

// Exportar dados
function exportData() {
    if (dataStorage.exportData()) {
        showNotification('Dados exportados com sucesso!', 'success');
    }
}

// Importar dados
function importData() {
    const input = document.createElement('input');
    input.type = 'file';
    input.accept = '.json';
    
    input.onchange = async function(e) {
        const file = e.target.files[0];
        if (!file) return;
        
        try {
            await dataStorage.importData(file);
            updateDisplay();
            showNotification('Dados importados com sucesso!', 'success');
        } catch (error) {
            showNotification(error.message, 'error');
        }
    };
    
    input.click();
}

// Resetar dados
function resetData() {
    dataStorage.resetData();
}

// Adicionar semana
function addTrackingWeek() {
    showNotification('Funcionalidade em desenvolvimento!', 'info');
}

// Sistema de notificações
function showNotification(message, type = 'success') {
    const notification = document.createElement('div');
    notification.style.cssText = `
        position: fixed;
        top: 20px;
        right: 20px;
        padding: 15px 20px;
        border-radius: 8px;
        color: white;
        font-weight: 600;
        z-index: 10000;
        box-shadow: 0 4px 12px rgba(0,0,0,0.15);
        animation: slideIn 0.3s ease;
        max-width: 300px;
    `;
    
    const colors = {
        success: '#27ae60',
        error: '#e74c3c',
        warning: '#f39c12',
        info: '#3498db'
    };
    
    notification.style.backgroundColor = colors[type] || colors.success;
    notification.textContent = message;
    
    document.body.appendChild(notification);
    
    setTimeout(() => {
        notification.style.animation = 'slideOut 0.3s ease';
        setTimeout(() => {
            if (notification.parentNode) {
                document.body.removeChild(notification);
            }
        }, 300);
    }, 3000);
}

// Inicializar
document.addEventListener('DOMContentLoaded', initializePage);