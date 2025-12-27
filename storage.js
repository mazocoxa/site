// Sistema de Armazenamento Local Melhorado
class DataStorage {
    constructor() {
        this.STORAGE_KEY = 'fitnessPlanData_v3';
        this.MAX_IMAGE_SIZE = 50000; // 50KB para imagens em Base64
        this.init();
    }
    
    init() {
        // Tentar carregar dados ao inicializar
        this.loadData();
    }
    
    // Comprimir Base64 para reduzir tamanho
    compressBase64(base64String) {
        if (!base64String || base64String.length < this.MAX_IMAGE_SIZE) {
            return base64String;
        }
        
        // Para imagens grandes, armazenar apenas URL se disponível
        // ou usar uma imagem placeholder
        console.warn('Imagem muito grande para armazenamento local. Usando placeholder.');
        return ''; // Retorna vazio para imagens muito grandes
    }
    
    // Salvar dados
    saveData() {
        try {
            // Preparar dados para salvar
            const saveData = {
                userData: window.userData,
                workouts: window.workouts,
                timestamp: new Date().toISOString(),
                version: '3.0'
            };
            
            // Comprimir imagens grandes antes de salvar
            this.compressImagesInWorkouts(saveData.workouts);
            
            // Salvar no localStorage
            localStorage.setItem(this.STORAGE_KEY, JSON.stringify(saveData));
            
            // Também salvar uma versão simplificada sem imagens grandes
            const simpleData = {
                userData: window.userData,
                workouts: this.createSimpleWorkoutsCopy(window.workouts),
                timestamp: new Date().toISOString(),
                version: '3.0-simple'
            };
            localStorage.setItem(this.STORAGE_KEY + '_simple', JSON.stringify(simpleData));
            
            console.log('Dados salvos com sucesso');
            return true;
        } catch (error) {
            console.error('Erro ao salvar dados:', error);
            return false;
        }
    }
    
    // Comprimir imagens nos workouts
    compressImagesInWorkouts(workouts) {
        for (const day in workouts) {
            workouts[day].forEach(exercise => {
                if (exercise.image && exercise.image.startsWith('data:image')) {
                    exercise.image = this.compressBase64(exercise.image);
                }
            });
        }
    }
    
    // Criar cópia simples dos workouts (sem imagens Base64)
    createSimpleWorkoutsCopy(workouts) {
        const simpleCopy = {};
        for (const day in workouts) {
            simpleCopy[day] = workouts[day].map(exercise => ({
                name: exercise.name,
                reps: exercise.reps,
                sets: exercise.sets,
                weight: exercise.weight,
                image: exercise.image && exercise.image.startsWith('http') ? exercise.image : ''
            }));
        }
        return simpleCopy;
    }
    
    // Carregar dados
    loadData() {
        try {
            const savedData = localStorage.getItem(this.STORAGE_KEY);
            
            if (savedData) {
                const data = JSON.parse(savedData);
                
                // Verificar versão
                if (data.version && data.version.startsWith('3.0')) {
                    window.userData = data.userData || window.userData;
                    window.workouts = data.workouts || window.workouts;
                    
                    console.log('Dados carregados do armazenamento local');
                    return true;
                } else {
                    console.log('Versão de dados antiga, usando padrão');
                }
            }
        } catch (error) {
            console.error('Erro ao carregar dados:', error);
        }
        return false;
    }
    
    // Exportar dados para arquivo
    exportData() {
        const data = {
            userData: window.userData,
            workouts: window.workouts,
            timestamp: new Date().toISOString(),
            version: '3.0'
        };
        
        const dataStr = JSON.stringify(data, null, 2);
        const dataUri = 'data:application/json;charset=utf-8,'+ encodeURIComponent(dataStr);
        
        const exportFileDefaultName = `plano-treinamento-${new Date().toISOString().split('T')[0]}.json`;
        
        const linkElement = document.createElement('a');
        linkElement.setAttribute('href', dataUri);
        linkElement.setAttribute('download', exportFileDefaultName);
        linkElement.click();
        
        return true;
    }
    
    // Importar dados de arquivo
    importData(file) {
        return new Promise((resolve, reject) => {
            const reader = new FileReader();
            
            reader.onload = (event) => {
                try {
                    const data = JSON.parse(event.target.result);
                    
                    // Validar dados
                    if (!data.userData || !data.workouts) {
                        reject(new Error('Arquivo inválido: estrutura de dados incorreta'));
                        return;
                    }
                    
                    window.userData = data.userData;
                    window.workouts = data.workouts;
                    
                    // Salvar no localStorage
                    this.saveData();
                    
                    resolve(true);
                } catch (error) {
                    reject(new Error('Erro ao processar arquivo JSON'));
                }
            };
            
            reader.onerror = () => {
                reject(new Error('Erro ao ler arquivo'));
            };
            
            reader.readAsText(file);
        });
    }
    
    // Resetar dados
    resetData() {
        if (confirm('Tem certeza que deseja resetar todos os dados? Isso não pode ser desfeito.')) {
            localStorage.removeItem(this.STORAGE_KEY);
            localStorage.removeItem(this.STORAGE_KEY + '_simple');
            
            // Recarregar dados padrão
            window.location.reload();
        }
    }
    
    // Verificar espaço disponível
    checkStorageSpace() {
        try {
            let total = 0;
            for (let key in localStorage) {
                if (localStorage.hasOwnProperty(key)) {
                    total += localStorage[key].length;
                }
            }
            return {
                used: total,
                available: 5 * 1024 * 1024 - total, // 5MB é o limite comum
                percentage: (total / (5 * 1024 * 1024)) * 100
            };
        } catch (error) {
            return { used: 0, available: 0, percentage: 0 };
        }
    }
}

// Inicializar sistema de armazenamento
const dataStorage = new DataStorage();