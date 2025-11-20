#!/bin/bash

# Target number of commits
TARGET=305

# Current number of commits
CURRENT=$(git rev-list --count HEAD)

echo "Current commit count: $CURRENT"
echo "Target commit count: $TARGET"

if [ $CURRENT -ge $TARGET ]; then
    echo "Already have enough commits."
    exit 0
fi

NEEDED=$((TARGET - CURRENT))
echo "Generating $NEEDED empty commits..."

for i in $(seq 1 $NEEDED); do
    git commit --allow-empty -m "chore: automated update $i"
done

echo "Done. New commit count: $(git rev-list --count HEAD)"
