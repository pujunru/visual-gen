.PHONY: install start start-backend start-frontend check-node

check-node:
	@if ! command -v node > /dev/null; then \
		echo "Node.js not found. Installing via Homebrew..."; \
		if command -v brew > /dev/null; then \
			brew install node; \
		else \
			echo "Homebrew not found. Please install Node.js manually: https://nodejs.org/"; \
			exit 1; \
		fi \
	fi

install: check-node
	npm install
	cd backend && npm install
	@if [ ! -f backend/.env ]; then \
		cp backend/.env.example backend/.env; \
		echo "Created backend/.env from .env.example"; \
	fi

start-backend:
	cd backend && npm run start:dev

start-frontend:
	npm run dev

start:
	@echo "Starting fullstack service..."
	@$(MAKE) -j2 start-backend start-frontend
