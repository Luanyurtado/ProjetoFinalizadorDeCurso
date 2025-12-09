import { useState } from "react";
import { adicionarExercicio } from "../../services/api";
import "./cadastroExercicio.css";

const CadastroExercicio: React.FC = () => {
  const [formData, setFormData] = useState({
    nome: "",
    descricao: "",
    tipo: "",
    series: 3,
    repeticoes: 12,
    duracao: 30,
    serieId: 1
  });

  const [isLoading, setIsLoading] = useState(false);
  const [imagemFile, setImagemFile] = useState<File | null>(null);
  const [previewUrl, setPreviewUrl] = useState<string>("");

  const handleChange = (field: string, value: string | number) => {
    setFormData(prev => ({
      ...prev,
      [field]: value
    }));
  };

  // 🔥 Função SIMPLES para converter para Base64 - SEM compressão
  const converterParaBase64 = (file: File): Promise<string> => {
    return new Promise((resolve, reject) => {
      const reader = new FileReader();
      reader.readAsDataURL(file);
      reader.onload = () => resolve(reader.result as string);
      reader.onerror = (error) => reject(error);
    });
  };

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      // 🔥 Validação básica de tipo
      if (!file.type.match(/image\/(png|jpeg|jpg|gif|webp|bmp)/)) {
        alert("Por favor, selecione uma imagem válida (PNG, JPG, JPEG, GIF, WebP, BMP)!");
        e.target.value = "";
        return;
      }

      // 🔥 REMOVIDO limite de tamanho (backend agora suporta grandes imagens)
      // Apenas um aviso para imagens muito grandes
      if (file.size > 10 * 1024 * 1024) { // 10MB
        const confirmar = window.confirm(
          `⚠️ Esta imagem é grande (${(file.size / (1024 * 1024)).toFixed(2)} MB).\n` +
          `O cadastro pode ser mais lento. Deseja continuar?`
        );
        if (!confirmar) {
          e.target.value = "";
          return;
        }
      }

      // Criar preview
      const url = URL.createObjectURL(file);
      setPreviewUrl(url);
      setImagemFile(file);
      
      console.log(`📸 Imagem selecionada: ${file.name} (${(file.size / 1024).toFixed(2)} KB)`);
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);

    // Validação
    if (!formData.nome.trim() || 
        !formData.descricao.trim() || 
        !formData.tipo || 
        formData.series <= 0 || 
        formData.repeticoes <= 0 || 
        formData.duracao <= 0 || 
        formData.serieId <= 0) {
      alert("Preencha todos os campos obrigatórios!");
      setIsLoading(false);
      return;
    }

    try {
      console.log("=== INICIANDO CADASTRO DE EXERCÍCIO ===");
      
      // 🔥 Processar a imagem - SEM imagem padrão, SEM compressão forçada
      let imagemFinal = "";
      
      if (imagemFile) {
        console.log("🔄 Convertendo imagem para Base64...");
        imagemFinal = await converterParaBase64(imagemFile);
        console.log(`✅ Imagem convertida: ${imagemFinal.length} caracteres`);
        console.log(`📊 Tamanho aproximado: ${(imagemFinal.length / 1024).toFixed(2)} KB em Base64`);
      } else {
        console.log("ℹ️ Nenhuma imagem selecionada - campo imagem ficará vazio");
      }

      // ESTRUTURA para enviar
      const dadosParaEnviar = {
        nome: formData.nome.trim(),
        descricao: formData.descricao.trim(),
        tipo: formData.tipo,
        duracao: Number(formData.duracao),
        series: Number(formData.series),
        repeticoes: Number(formData.repeticoes),
        imagem: imagemFinal, // 🔥 Pode ser string vazia se não tiver imagem
        serie: {
          id: Number(formData.serieId)
        }
      };

      console.log("📤 Dados a serem enviados:", {
        ...dadosParaEnviar,
        imagem: imagemFinal ? `[Base64 - ${imagemFinal.length} caracteres]` : "[Vazio]"
      });

      const adminEmail = localStorage.getItem("usuarioEmail") || 
                        localStorage.getItem("userEmail") || 
                        "admin@gmail.com";
      
      console.log("👤 Email do admin:", adminEmail);

      // Chamada para API
      const exercicioCadastrado = await adicionarExercicio(dadosParaEnviar, adminEmail);
      
      console.log("✅ Exercício cadastrado com sucesso:", exercicioCadastrado);
      
      alert(`🎉 Exercício "${exercicioCadastrado.nome}" cadastrado com sucesso!`);
      
      // Reset
      resetForm();

    } catch (error: any) {
      console.error("❌ Erro completo:", error);
      
      if (error.response) {
        const errorData = error.response.data;
        let errorMessage = "Erro ao cadastrar exercício!";
        
        if (errorData?.message) errorMessage = errorData.message;
        else if (errorData?.error) errorMessage = errorData.error;
        
        console.log("Status do erro:", error.response.status);
        console.log("Mensagem de erro:", errorMessage);
        
        if (error.response.status === 500) {
          if (errorMessage.includes("Data too long") || errorMessage.includes("imagem")) {
            alert(`🚨 ERRO: Problema com a imagem!\n\nO backend ainda não está aceitando imagens grandes.\nVerifique se a alteração no banco foi aplicada.\n\nErro: ${errorMessage}`);
          } else {
            alert(`Erro 500: ${errorMessage}`);
          }
        } else if (error.response.status === 404) {
          alert(`❌ Série não encontrada! ID: ${formData.serieId}`);
        } else if (error.response.status === 403) {
          alert("❌ Apenas administradores podem cadastrar exercícios!");
        } else if (error.response.status === 400) {
          alert(`❌ Dados inválidos: ${errorMessage}`);
        } else {
          alert(`Erro ${error.response.status}: ${errorMessage}`);
        }
      } else if (error.request) {
        alert("❌ Erro de conexão! Verifique se o servidor está rodando.");
      } else {
        alert(`❌ Erro: ${error.message}`);
      }
    } finally {
      setIsLoading(false);
    }
  };

  const resetForm = () => {
    if (previewUrl) {
      URL.revokeObjectURL(previewUrl);
      setPreviewUrl("");
    }
    
    setImagemFile(null);
    
    setFormData({
      nome: "",
      descricao: "",
      tipo: "",
      series: 3,
      repeticoes: 12,
      duracao: 30,
      serieId: 1
    });

    const fileInput = document.querySelector('input[type="file"]') as HTMLInputElement;
    if (fileInput) {
      fileInput.value = "";
    }
  };

  // 🔥 Função para remover a imagem selecionada
  const removerImagem = () => {
    if (previewUrl) {
      URL.revokeObjectURL(previewUrl);
    }
    setPreviewUrl("");
    setImagemFile(null);
    
    const fileInput = document.querySelector('input[type="file"]') as HTMLInputElement;
    if (fileInput) {
      fileInput.value = "";
    }
    
    alert("Imagem removida. O exercício será cadastrado sem imagem.");
  };

  return (
    <div className="cadastro-exercicio-container">
      <div className="cadastro-exercicio-box">
        <h2 className="cadastro-exercicio-title">Cadastro de Exercício</h2>

        {/* Aviso sobre imagem (agora opcional) */}
        <div style={{ 
          background: 'rgba(13, 110, 253, 0.1)', 
          border: '1px solid #0d6efd',
          padding: '12px', 
          borderRadius: '8px', 
          marginBottom: '20px',
          fontSize: '13px',
          color: '#0d6efd'
        }}>
          <strong>📸 Imagem do Exercício (OPCIONAL)</strong>
          <br />
          Agora você pode enviar qualquer imagem! O backend foi configurado para aceitar imagens grandes.
          {imagemFile && (
            <div style={{marginTop: '8px'}}>
              <strong>Imagem selecionada:</strong> {imagemFile.name} ({(imagemFile.size / 1024).toFixed(2)} KB)
            </div>
          )}
        </div>

        <form onSubmit={handleSubmit} className="cadastro-exercicio-form">
          
          <div className="cadastro-exercicio-input-group">
            <label>Nome do Exercício *</label>
            <input
              type="text"
              placeholder="Ex: Supino Reto"
              value={formData.nome}
              onChange={(e) => handleChange('nome', e.target.value)}
              className="cadastro-exercicio-input"
              required
              disabled={isLoading}
            />
          </div>

          <div className="cadastro-exercicio-input-group">
            <label>Descrição *</label>
            <textarea
              placeholder="Descreva o exercício..."
              value={formData.descricao}
              onChange={(e) => handleChange('descricao', e.target.value)}
              className="cadastro-exercicio-input"
              rows={3}
              required
              disabled={isLoading}
            />
          </div>

          <div className="cadastro-exercicio-input-group">
            <label>ID da Série *</label>
            <input
              type="number"
              placeholder="Ex: 1, 2, 3..."
              value={formData.serieId}
              min={1}
              onChange={(e) => handleChange('serieId', parseInt(e.target.value) || 1)}
              className="cadastro-exercicio-input"
              required
              disabled={isLoading}
            />
            <small style={{color: '#6c757d', fontSize: '12px', marginTop: '5px'}}>
              Deve ser um ID de série que já existe no banco
            </small>
          </div>

          <div className="cadastro-exercicio-input-group">
            <label>Tipo *</label>
            <select
              value={formData.tipo}
              onChange={(e) => handleChange('tipo', e.target.value)}
              className="cadastro-exercicio-input"
              required
              disabled={isLoading}
            >
              <option value="">Selecione o tipo</option>
              <option value="Peito">Peito</option>
              <option value="Costas">Costas</option>
              <option value="Perna">Perna</option>
              <option value="Ombro">Ombro</option>
              <option value="Braço">Braço</option>
              <option value="Abdomen">Abdomen</option>
              <option value="Cardio">Cardio</option>
            </select>
          </div>

          <div className="cadastro-exercicio-row">
            <div className="cadastro-exercicio-input-group">
              <label>Séries *</label>
              <input
                type="number"
                value={formData.series}
                min={1}
                max={20}
                onChange={(e) => handleChange('series', parseInt(e.target.value) || 3)}
                className="cadastro-exercicio-input"
                required
                disabled={isLoading}
              />
            </div>

            <div className="cadastro-exercicio-input-group">
              <label>Repetições *</label>
              <input
                type="number"
                value={formData.repeticoes}
                min={1}
                max={50}
                onChange={(e) => handleChange('repeticoes', parseInt(e.target.value) || 12)}
                className="cadastro-exercicio-input"
                required
                disabled={isLoading}
              />
            </div>

            <div className="cadastro-exercicio-input-group">
              <label>Duração (segundos) *</label>
              <input
                type="number"
                value={formData.duracao}
                min={1}
                max={3600}
                onChange={(e) => handleChange('duracao', parseInt(e.target.value) || 30)}
                className="cadastro-exercicio-input"
                required
                disabled={isLoading}
              />
            </div>
          </div>

          {/* 🔥 CAMPO DE IMAGEM - AGORA TOTALMENTE LIBERADO */}
          <div className="cadastro-exercicio-input-group">
            <label>Imagem do Exercício (Opcional)</label>
            
            {/* Se já tem imagem, mostrar botão para remover */}
            {previewUrl ? (
              <div style={{marginBottom: '10px'}}>
                <button
                  type="button"
                  onClick={removerImagem}
                  style={{
                    padding: '6px 12px',
                    background: '#dc3545',
                    color: 'white',
                    border: 'none',
                    borderRadius: '4px',
                    cursor: 'pointer',
                    fontSize: '14px',
                    marginBottom: '10px'
                  }}
                >
                  ✖ Remover Imagem
                </button>
              </div>
            ) : (
              <input
                type="file"
                accept="image/*" // 🔥 Aceita QUALQUER tipo de imagem
                onChange={handleFileChange}
                className="cadastro-exercicio-input"
                disabled={isLoading}
              />
            )}
            
            {/* Preview da imagem */}
            {previewUrl && (
              <div style={{
                marginTop: '15px', 
                textAlign: 'center',
                padding: '15px',
                background: '#f8f9fa',
                borderRadius: '8px',
                border: '1px solid #dee2e6'
              }}>
                <p style={{fontSize: '14px', color: '#495057', marginBottom: '10px'}}>
                  <strong>Pré-visualização da imagem:</strong>
                  <br />
                  {imagemFile && `(${imagemFile.name} - ${(imagemFile.size / 1024).toFixed(2)} KB)`}
                </p>
                <img 
                  src={previewUrl} 
                  alt="Preview do exercício" 
                  style={{
                    maxWidth: '100%',
                    maxHeight: '300px',
                    borderRadius: '8px',
                    border: '1px solid #adb5bd',
                    boxShadow: '0 2px 8px rgba(0,0,0,0.1)'
                  }}
                />
              </div>
            )}
            
            <small style={{color: '#6c757d', fontSize: '12px', marginTop: '10px', display: 'block'}}>
              💡 Campo opcional. Se não selecionar uma imagem, o exercício será cadastrado sem imagem.
              <br />
              ✅ O backend agora suporta imagens de qualquer tamanho.
            </small>
          </div>

          {/* Botões */}
          <div style={{display: 'flex', gap: '15px', marginTop: '30px'}}>
            <button 
              type="button" 
              className="cadastro-exercicio-btn"
              onClick={resetForm}
              disabled={isLoading}
              style={{
                background: '#6c757d',
                color: 'white',
                flex: 1,
                padding: '12px'
              }}
            >
              Limpar Tudo
            </button>
            
            <button 
              type="submit" 
              className="cadastro-exercicio-btn"
              disabled={isLoading}
              style={{
                background: isLoading ? '#6c757d' : '#198754',
                color: 'white',
                flex: 2,
                padding: '12px',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                gap: '8px'
              }}
            >
              {isLoading ? (
                <>
                  <span style={{
                    width: '16px',
                    height: '16px',
                    border: '2px solid rgba(255,255,255,0.3)',
                    borderTopColor: 'white',
                    borderRadius: '50%',
                    animation: 'spin 1s linear infinite',
                    display: 'inline-block'
                  }}></span>
                  Cadastrando...
                </>
              ) : (
                '✅ Cadastrar Exercício'
              )}
            </button>
          </div>
        </form>

        {/* Informações técnicas (pode remover em produção) */}
        <div style={{ 
          marginTop: '30px',
          padding: '15px',
          background: 'rgba(108, 117, 125, 0.05)',
          border: '1px dashed #6c757d',
          borderRadius: '8px',
          fontSize: '12px'
        }}>
          <p style={{margin: '0 0 5px 0', color: '#6c757d'}}>
            <strong>📊 Status atual:</strong>
          </p>
          <ul style={{margin: '0', paddingLeft: '20px', color: '#6c757d'}}>
            <li>Imagem selecionada: {imagemFile ? '✅ Sim' : '❌ Não'}</li>
            <li>ID da série: {formData.serieId}</li>
            <li>Backend: http://localhost:8080/exercicios/cadastrar</li>
            <li>Tamanho máximo de imagem: ILIMITADO (banco configurado)</li>
          </ul>
        </div>
      </div>
    </div>
  );
};

// Adicionar animação do spinner
const style = document.createElement('style');
style.textContent = `
  @keyframes spin {
    to { transform: rotate(360deg); }
  }
`;
document.head.appendChild(style);

export default CadastroExercicio;