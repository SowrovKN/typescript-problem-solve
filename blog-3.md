# What Are Generics?

In TypeScript, generics allow you to use types as arguments. Therefore, generics can be used to provide type-safe coding.

## Example:

```ts
function identity(value: T): T {
 return value;
}
```

---


# Why Use Generics?

When you use the type `any` to accept passed parameters, you lose type safety.

## Example:

```ts
function identity(value: any): any {
 return value;
}
```

In this instance, there is no way for an error to be thrown even if a type is passed.

# Benefits Of Generics

## Reusable Code

You may write a single function that can operate on many types of data.

```ts

function getFirstItem(arr: T[]): T {

 return arr[0];

}

```

```ts

getFirstItem([1,2,3]);

getFirstItem(["a", "b"]);

```

## Type Safety

If a specific type is passed to the function, TypeScript will throw an error.

Example:

```ts

getFirstItem(["hello"]);
```

## Better IntelliSense

TypeScript will automatically determine the type of the result and provide matching suggestions.

```ts

result = identity("TypeScript");

```

* In the above example, TypeScript will infer the type of variable result to be TypeScript.*

## Real World Example:

```ts

type ApiResponse = ,

 { success: boolean; data: T;}

```

```ts

type User = { name: string;};

const response: ApiResponse = {

 success: true,

 data: {name: "Sowrov"}

};

```
# Conclusion

Using generics creates reusable, clean and type-safe code. Generics are extremely useful when developing large applications and need to maintain code.##What Are Generics?

