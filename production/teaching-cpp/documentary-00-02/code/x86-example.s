# Demonstration for x86 CPUs only: load hexadecimal 61 (decimal 97) into AL.
.text
.globl lesson_example
lesson_example:
    mov $0x61, %al
    ret
