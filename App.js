import React, { useState } from 'react';
import { View, Text, TextInput, TouchableOpacity, StyleSheet, Alert } from 'react-native';

export default function App() {
  // 1. Os States (Nossa memória)
  const [peso, setPeso] = useState('');
  const [altura, setAltura] = useState('');
  const [imc, setImc] = useState(null);
  const [classificacao, setClassificacao] = useState('');
  const [corDestaque, setCorDestaque] = useState('#000');

  // 2. A Função de Cálculo
  function calcularIMC() {
    // Troca a vírgula por ponto (pro JS conseguir calcular) e converte pra número
    const pesoNum = parseFloat(peso.replace(',', '.'));
    const alturaNum = parseFloat(altura.replace(',', '.'));

    // Validação: Se o usuário não digitou ou digitou zero na altura
    if (!pesoNum || !alturaNum || alturaNum === 0) {
      Alert.alert('Erro', 'Por favor, insira valores válidos para peso e altura.');
      return;
    }

    // A Matemática
    const resultadoIMC = pesoNum / (alturaNum * alturaNum);

    // 3. A Árvore de Decisão (Tabela da OMS)
    if (resultadoIMC < 18.5) {
      setClassificacao('Abaixo do Peso');
      setCorDestaque('#F39C12'); // Amarelo/Laranja Claro
    } else if (resultadoIMC >= 18.5 && resultadoIMC <= 24.9) {
      setClassificacao('Peso Normal (Eutrofia)');
      setCorDestaque('#2ECC71'); // Verde
    } else if (resultadoIMC >= 25.0 && resultadoIMC <= 29.9) {
      setClassificacao('Sobrepeso');
      setCorDestaque('#D68910'); // Amarelo Escuro
    } else if (resultadoIMC >= 30.0 && resultadoIMC <= 34.9) {
      setClassificacao('Obesidade Grau I');
      setCorDestaque('#E67E22'); // Laranja
    } else if (resultadoIMC >= 35.0 && resultadoIMC <= 39.9) {
      setClassificacao('Obesidade Grau II (Severa)');
      setCorDestaque('#E74C3C'); // Vermelho
    } else {
      setClassificacao('Obesidade Grau III (Mórbida)');
      setCorDestaque('#C0392B'); // Vermelho Escuro
    }

    // Salva o resultado formatado com 2 casas decimais
    setImc(resultadoIMC.toFixed(2));
  }

  // 4. Função para Limpar o Formulário
  function limparCampos() {
    setPeso('');
    setAltura('');
    setImc(null);
    setClassificacao('');
    setCorDestaque('#000');
  }

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Calculadora de IMC</Text>

      <View style={styles.form}>
        <TextInput
          style={styles.input}
          placeholder="Peso (ex: 75.5 ou 75,5)"
          keyboardType="numeric"
          value={peso}
          onChangeText={setPeso}
        />

        <TextInput
          style={styles.input}
          placeholder="Altura (ex: 1.75 ou 1,75)"
          keyboardType="numeric"
          value={altura}
          onChangeText={setAltura}
        />

        <TouchableOpacity style={styles.btnCalcular} onPress={calcularIMC}>
          <Text style={styles.btnText}>CALCULAR IMC</Text>
        </TouchableOpacity>

        <TouchableOpacity style={styles.btnLimpar} onPress={limparCampos}>
          <Text style={styles.btnLimparText}>Limpar Campos</Text>
        </TouchableOpacity>
      </View>

      {/* 5. Área de Resultado (Só aparece se o IMC foi calculado) */}
      {imc && (
        <View style={styles.resultadoContainer}>
          <Text style={styles.resultadoTitulo}>Seu IMC é:</Text>
          <Text style={styles.resultadoNumero}>{imc}</Text>
          
          {/* A cor aqui vem da nossa lógica de decisão! */}
          <Text style={[styles.resultadoClassificacao, { color: corDestaque }]}>
            {classificacao}
          </Text>
        </View>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#ecf0f1',
    justifyContent: 'center',
    padding: 20,
  },
  title: {
    fontSize: 28,
    fontWeight: 'bold',
    textAlign: 'center',
    color: '#2c3e50',
    marginBottom: 30,
  },
  form: {
    backgroundColor: '#fff',
    padding: 20,
    borderRadius: 12,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  input: {
    height: 50,
    borderWidth: 1,
    borderColor: '#bdc3c7',
    borderRadius: 8,
    paddingHorizontal: 15,
    marginBottom: 15,
    fontSize: 16,
    backgroundColor: '#fafafa',
  },
  btnCalcular: {
    backgroundColor: '#3498db',
    height: 50,
    borderRadius: 8,
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 10,
  },
  btnText: {
    color: '#fff',
    fontSize: 16,
    fontWeight: 'bold',
  },
  btnLimpar: {
    height: 50,
    justifyContent: 'center',
    alignItems: 'center',
  },
  btnLimparText: {
    color: '#7f8c8d',
    fontSize: 16,
    fontWeight: '600',
  },
  resultadoContainer: {
    marginTop: 30,
    alignItems: 'center',
    backgroundColor: '#fff',
    padding: 20,
    borderRadius: 12,
    shadowColor: '#000',
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  resultadoTitulo: {
    fontSize: 18,
    color: '#34495e',
    marginBottom: 5,
  },
  resultadoNumero: {
    fontSize: 48,
    fontWeight: 'bold',
    color: '#2c3e50',
    marginBottom: 10,
  },
  resultadoClassificacao: {
    fontSize: 22,
    fontWeight: 'bold',
    textAlign: 'center',
  },
});