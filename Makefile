PKG_MANAGER ?= $(shell command -v pnpm 2>/dev/null && echo pnpm || echo npm)
RUN := $(if $(filter pnpm,$(PKG_MANAGER)),pnpm,npm run)

.PHONY: install dev build preview clean

install:
	$(PKG_MANAGER) install

dev:
	$(RUN) dev

build:
	$(RUN) build

preview:
	$(RUN) preview

clean:
	rm -rf dist node_modules
