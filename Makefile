.PHONY: build test demo grafico serve assets check clean

build:
	./bin/ara1081 --version

test:
	node --test tests/*.test.ts

demo:
	./bin/ara1081 demo

grafico:
	./bin/ara1081 grafico > assets/grafico.svg

serve:
	./bin/ara1081 serve

assets:
	python3 tools/make_assets.py

check: test
	./bin/ara1081 grafico > /tmp/ara1081-grafico-check.svg
	diff assets/grafico.svg /tmp/ara1081-grafico-check.svg
	./bin/ara1081 demo > /dev/null
	./bin/ara1081 plan exemplo/predio.json > /dev/null

clean:
	rm -rf node_modules dist __pycache__ tools/__pycache__
