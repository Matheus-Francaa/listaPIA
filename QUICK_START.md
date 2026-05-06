# 🚀 QUICK START - Módulo PIA

## Em 5 Minutos

### 1. Instalar
```bash
npm install
```

### 2. Configurar angular.json ✅
```json
{
  "styles": [
    "src/styles.scss",
    "node_modules/@govbr-ds/core/dist/core.min.css"
  ],
  "scripts": [
    "node_modules/@govbr-ds/core/dist/core.min.js"
  ]
}
```

### 3. Importar no AppModule ✅
```typescript
import { PiaModule } from './pia/pia.module';

@NgModule({
  imports: [PiaModule]
})
```

### 4. Configurar Rotas ✅
```typescript
{
  path: 'pia',
  loadChildren: () => import('./pia/pia.module').then(m => m.PiaModule)
}
```

### 5. Executar
```bash
ng serve
# Acesse: http://localhost:4200/pia
```

---

## Estrutura de Arquivos

```
✅ src/app/pia/
   ├── pia.module.ts
   ├── pia-routing.module.ts
   ├── models/pia.model.ts
   ├── services/pia.service.ts
   ├── pages/
   │   ├── pia-list/
   │   └── pia-detail/
   └── components/
       └── pia-modal-criar/
```

---

## Recursos Principais

| Recurso | Status | Local |
|---------|--------|-------|
| Listagem | ✅ | `/pia` |
| Criar | ✅ | Modal |
| Editar | ✅ | Modal |
| Excluir | ✅ | Confirmação |
| Detalhes | ✅ | `/pia/:id` |
| Busca | ✅ | Campo superior |
| Filtros | ✅ | Barra inferior |
| Paginação | ✅ | Rodapé tabela |
| Exportar CSV | ✅ | Botão |

---

## Dados de Exemplo

Já inclusos! Aparecerão ao iniciar:

```
✅ ONAC-2026-0001 - João Silva Santos
✅ ONAC-2026-0002 - Maria Oliveira Costa
✅ ONAC-2026-0003 - Pedro Ferreira Gomes
```

---

## Componentes DSGOV Usados

- `br-button` - Botões
- `br-input` - Inputs
- `br-select` - Selects
- `br-table` - Tabelas
- `br-modal` - Modais
- `br-tag` - Badges
- `br-pagination` - Paginação
- `br-breadcrumb` - Breadcrumb

---

## Cores (Tokens DSGOV)

```
🔵 Primária: #0050b3
🔴 Danger: #cc0000
🟡 Warning: #f4a400
🟢 Success: #07893b
🔵 Info: #0066cc
⚫ Secondary: #666666
```

---

## Build para Produção

```bash
ng build --configuration production
# Resultado em: dist/lista-pia/
```

---

## Estrutura de Dados

### Pia Interface
```typescript
{
  id: 'ONAC-2026-0001',           // Auto-gerado
  nome: 'João Silva',
  cpf: '123.456.789-00',
  taxaRisco: 85,                  // 0-100
  nivelRisco: 'Alto',             // Auto-calculado
  dataUltimoRegistro: Date,
  statusAnalise: 'Em Análise'
}
```

### Cálculo de Risco
```
≥ 70 → Alto (🔴)
40-69 → Médio (🟡)
< 40 → Baixo (🟢)
```

---

## Métodos do Serviço

```typescript
getAll(filtros?)          // Lista com filtros
create(data)              // Criar novo
update(id, data)          // Atualizar
delete(id)                // Deletar
getById(id)               // Buscar por ID
loadMockData()            // Carregar exemplos
```

---

## Filtros Disponíveis

### Data
- Hoje
- 7 dias
- 30 dias
- 90 dias

### Risco
- Alto
- Médio
- Baixo

### Status
- Pendente
- Em Análise
- Concluído
- Arquivado

### Busca
- Por ID ONAC
- Por CPF
- Por Nome

---

## Validações

| Campo | Regra |
|-------|-------|
| Nome | Obrigatório, min 3 caracteres |
| CPF | Obrigatório, dígito verificador |
| Taxa | Obrigatório, 0-100 |
| Status | Obrigatório, valores pré-definidos |

---

## Atalhos Keyboard

| Atalho | Ação |
|--------|------|
| `Tab` | Navegar entre campos |
| `Enter` | Submeter formulário |
| `Esc` | Fechar modal |

---

## Mobile First

✅ Responsivo em todos os tamanhos
✅ Touch-friendly
✅ Sem zoom involuntário

Breakpoints:
- Desktop: ≥1200px
- Tablet: 768px-1199px
- Mobile: <768px

---

## Integração Backend

Para conectar com API:

1. Injetar `HttpClient`
2. Chamar endpoints REST
3. Mapear resposta para `Pia[]`

Exemplo:
```typescript
getAll(): Observable<Pia[]> {
  return this.http.get<Pia[]>('/api/pia');
}
```

---

## Troubleshooting

| Erro | Solução |
|------|---------|
| "Cannot find module" | `npm install` |
| "ng: command not found" | `npm install -g @angular/cli` |
| DSGOV não funciona | Verificar `angular.json` |
| Sem dados | Chamar `loadMockData()` |

---

## Documentação

- [README.md](README.md) - Visão geral
- [SETUP.md](SETUP.md) - Configuração
- [GUIA_USO.md](GUIA_USO.md) - Guia detalhado
- [DSGOV](https://www.gov.br/ds) - Design System

---

## ✅ Checklist Pós-Instalação

- [ ] `npm install` executado
- [ ] `angular.json` configurado
- [ ] Módulo importado
- [ ] Rotas configuradas
- [ ] `ng serve` funcionando
- [ ] Página carrega em localhost:4200/pia
- [ ] Dados de exemplo aparecem
- [ ] Botões funcionam
- [ ] Filtros funcionam
- [ ] Exportação funciona

---

**Status**: ✅ Pronto para usar!

Para mais detalhes, veja [GUIA_USO.md](GUIA_USO.md)
