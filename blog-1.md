# Why is `any` considered a “Type Safety Hole”? Why is `unknown` safer?

One of the most important properties of TypeScript is **Type Safety**, which helps detect mistakes while writing code. However, there are cases when we work with data whose type is not known to us before starting work. That’s why many programmers choose to use `any`. However, there’s a major problem with using `any`, hence the name “Type Safety Hole”.

---

# What is `any`?

`any` is the type that tells TypeScript,

> "There is no need to check the type of this variable."

## Example:

```ts
let data: any = "Hello";

data.toUpperCase();
data = 100;
data.toFixed(2);
```

# Why is `any` Called "Type Safety Hole"?

Normally, TypeScript throws an error on using wrong types. However, the use of the `any` keyword breaks that protection.

Example:

```ts
let value: any = 50;

console.log(value.toUpperCase());
```

In this case, TypeScript will not throw any errors. But it will cause an app to crash at runtime because there is no `toUpperCase()` method for numbers.

It means that:

- We did not detect the error during compilation.
- Error occurred during execution.

That’s why `any` breaks TypeScript type safety. And hence, called "type safety hole".

# `unknown` Why is It Safer?

`unknown`-too is a type which is used to handle unknown/unpredictable data. But unlike `any`, it is not unsafe.

```ts
let value: unknown = "TypeScript";
```

Now it will not allow you to use methods:

```ts
value.toUpperCase(); // Error
```

Because TypeScript wants to be sure whether it is a string or not.

---

# Conclusion

With `any`, we lose what is known to be TypeScript's greatest strength: type safety. With `unknown`, however, there is a guarantee that the developer needs to first check the type of the variable before using it. As such, using `unknown` is seen as a safer option than using `any`.