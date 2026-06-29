````markdown
# EcoDescarte

# EcoDescarte

Sistema web desenvolvido para auxiliar a população do município de Ji-Paraná – RO na localização de pontos de descarte de resíduos eletroeletrônicos.

O projeto foi desenvolvido como atividade acadêmica da disciplina de Desenvolvimento Web, utilizando uma arquitetura cliente-servidor baseada em API REST e banco de dados MongoDB.

---

## Tecnologias Utilizadas

### Front-end

- HTML5
- CSS3
- JavaScript (ES6)

### Back-end

- Node.js
- Express.js

### Banco de Dados

- MongoDB
- Mongoose

### Bibliotecas

- Leaflet.js
- OpenStreetMap
- Font Awesome

---

## Funcionalidades

- Consulta de ecopontos cadastrados;
- Pesquisa por nome, bairro ou endereço;
- Filtro por categoria de resíduos aceitos;
- Exibição dos ecopontos em mapa interativo;
- Visualização detalhada das informações de cada ponto de coleta;
- Redirecionamento para navegação pelo Google Maps.

---

## Estrutura do Projeto

```text
EcoDescarte/
│
├── backend/
│   ├── config/
│   ├── controllers/
│   ├── middleware/
│   ├── models/
│   ├── routes/
│   ├── services/
│   ├── package.json
│   └── server.js
│
├── frontend/
│   ├── assets/
│   ├── css/
│   ├── js/
│   └── index.html
│
├── README.md
└── .gitignore
```

---

## Como Executar

### 1. Clonar o repositório

```bash
git clone https://github.com/big0grande/EcoDescarte.git
```

### 2. Acessar a pasta do backend

```bash
cd EcoDescarte/backend
```

### 3. Instalar as dependências

```bash
npm install
```

### 4. Configurar o arquivo `.env`

```env
MONGODB_URI=mongodb://127.0.0.1:27017/ecodescarte
PORT=3000
```

### 5. Iniciar o servidor

```bash
npm start
```

ou

```bash
node server.js
```

### 6. Executar o Front-end

Abra o arquivo `frontend/index.html` utilizando a extensão **Live Server** do Visual Studio Code.

---

## Banco de Dados

O sistema utiliza o MongoDB para armazenamento dos ecopontos.

O arquivo `ecopoints.json`, disponibilizado juntamente com o projeto, contém os registros utilizados durante o desenvolvimento e pode ser importado diretamente pelo MongoDB Compass por meio da opção **Import Data**.

---

## Endpoints da API

| Método | Endpoint | Descrição |
|:-------:|----------|-----------|
| GET | `/api/ecopoints` | Lista todos os ecopontos cadastrados |
| GET | `/api/ecopoints/:id` | Consulta um ecoponto pelo identificador |
| POST | `/api/ecopoints` | Cadastra um novo ecoponto |
| PUT | `/api/ecopoints/:id` | Atualiza um ecoponto existente |
| DELETE | `/api/ecopoints/:id` | Remove um ecoponto |

---

## Organização do Projeto

| Diretório | Finalidade |
|------------|------------|
| `backend/config` | Configuração da conexão com o MongoDB |
| `backend/controllers` | Regras de negócio da aplicação |
| `backend/middleware` | Middlewares utilizados pelo servidor |
| `backend/models` | Modelos do banco de dados |
| `backend/routes` | Definição das rotas da API |
| `backend/services` | Serviços auxiliares |
| `frontend/assets` | Recursos estáticos |
| `frontend/css` | Arquivos de estilização |
| `frontend/js` | Scripts JavaScript |

---

## Autor

**Joicy Lopes de Almeida**

Projeto desenvolvido para fins acadêmicos na disciplina de Desenvolvimento Web.
````
